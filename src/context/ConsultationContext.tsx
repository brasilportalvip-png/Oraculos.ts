import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
} from 'react';
import { Consultant, ConsultationSession, ChatMessage, OracleType, FinancialTransaction } from '../types';
import { dec } from '../utils/numeros';
import { useAuth } from './AuthContext';
import { INITIAL_CONSULTANTS } from '../data/mockData';
import { auth } from '../firebase';
import { SEM_MENSAGEM_MS } from '../data/tempoDaConsulta';
import { VIRTUAL_PROFILES, ehOraculistaDaCasa } from '../data/virtualProfiles';
import { montarBoasVindas } from '../utils/timeGreeting';

interface ConsultationContextType {
  activeSession: ConsultationSession | null;
  consultants: Consultant[];
  pastSessions: ConsultationSession[];
  transactions: FinancialTransaction[];
  isRechargeModalOpen: boolean;
  setIsRechargeModalOpen: (open: boolean) => void;


  startConsultation: (
  consultant: Consultant,
  oracle: OracleType,
  mode: 'chat' | 'video',
) => Promise<{
  success: boolean;
  message?: string;
}>;


/** Falso quando o especialista ainda está respondendo: a mensagem não foi e deve ficar no campo. */
  sendMessage: (text: string) => boolean;
  cancelPendingConsultation: () => Promise<{ success: boolean; message?: string }>;
  drawOracleCard: () => Promise<void>;
  endConsultation: (
  rating?: number,
  reviewText?: string,
) => Promise<{
  success: boolean;
  message?: string;
}>;
  addTransaction: (tx: FinancialTransaction) => void;
  marcarConversa: () => void;
  sairDaSala: (recarregar?: boolean) => void;
  updateConsultantStatus: (consultantId: string, status: 'online' | 'busy' | 'offline') => void;
  updateConsultantPrice: (consultantId: string, newPrice: number) => void;
}

const ConsultationContext = createContext<ConsultationContextType | undefined>(undefined);

interface PersistedWalletTransaction {
  id?: string;
  userId?: string;
  type?: FinancialTransaction['type'];
  minutes?: number;
  amount?: number;
  status?: FinancialTransaction['status'];
  createdAt?: string;
  reason?: string;
  balanceBefore?: number;
  balanceAfter?: number;
}

interface PersistedConsultationSession {
  id?: string;
  userId?: string;
  consultantId?: string;
  consultantName?: string;
  oracleType?: OracleType;
  mode?: 'chat' | 'video';
  startedAt?: string;
  endedAt?: string;
  durationMinutes?: number;
  pricePerMinute?: number;
  debitMinutes?: number;
  ratingGiven?: number;
  reviewText?: string;
  status?: string;
  expiresAt?: string;
}

export const ConsultationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
  user,
  isAuthenticated,
  syncMinuteBalance,
} = useAuth();
  const [activeSession, setActiveSession] = useState<ConsultationSession | null>(() => {
    try {
      const saved = sessionStorage.getItem('oraculos_active_session') || localStorage.getItem('oraculos_active_session');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.id && parsed.status === 'active') {
          return parsed;
        }
      }
    } catch {}
    return null;
  });

  const resumeActiveConsultation = useCallback(async (): Promise<boolean> => {
    if (!isAuthenticated || !user || user.id === 'guest' || !auth.currentUser) {
      return false;
    }

    try {
      const idToken = await auth.currentUser.getIdToken();
      const response = await fetch('/api/finance/active-consultation', {
        headers: { Authorization: `Bearer ${idToken}` },
        cache: 'no-store',
      });
      const body = await response.json().catch(() => ({}));
      const session = body.data?.activeSession;

      if (!response.ok || !body.success || !session?.id) {
        return false;
      }

      const consultant = INITIAL_CONSULTANTS.find((item) => item.id === session.consultantId);
      const startedAt = new Date(String(session.startedAt || ''));
      // O relógio do aparelho pode estar errado: a conta é feita pela hora do servidor
      const atraso = Date.now() - (Date.parse(String(body.data?.agora || '')) || Date.now());
      const durationSeconds = Number.isFinite(startedAt.getTime())
        ? Math.max(0, Math.floor((Date.now() - atraso - startedAt.getTime()) / 1000))
        : 0;
      const messages = Array.isArray(session.messages) ? session.messages : [];

      setActiveSession({
        id: String(session.id),
        clientId: user.id,
        clientName: user.name,
        consultantId: String(session.consultantId || ''),
        consultantName: String(session.consultantName || consultant?.name || 'Especialista'),
        consultantAvatar: consultant?.avatar || '/brand/logo-oraculos.png',
        oracleType: (session.oracleType || 'tarot') as OracleType,
        mode: session.mode === 'video' ? 'video' : 'chat',
        status: session.status === 'requested' ? 'waiting' : 'active',
        expiresAt: typeof session.expiresAt === 'string' ? session.expiresAt : undefined,
        autoEndsAt: typeof session.autoEndsAt === 'string' ? new Date(Date.parse(session.autoEndsAt) + atraso).toISOString() : undefined,
        startTime: Number.isFinite(startedAt.getTime())
          ? startedAt.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
          : new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        inicioMs: Date.now() - durationSeconds * 1000,
        ultimaConversaMs: (Date.parse(String(session.ultimaConversaEm || session.startedAt || '')) || Date.now() - atraso) + atraso,
        durationSeconds,
        pricePerMinute: Number(session.pricePerMinute || consultant?.pricePerMinute || 0),
        totalCost: 0,
        adminCommission: 0,
        consultantEarnings: 0,
        messages,
      });
      return true;
    } catch (error) {
      console.warn('[ORACULOS.TS] Não foi possível retomar a consulta ativa:', error);
      return false;
    }
  }, [isAuthenticated, user?.id, user?.name]);

  useEffect(() => {
    if (!isAuthenticated || !user || user.id === 'guest') return;

    if (activeSession) {
      if (activeSession.clientId !== user.id) setActiveSession(null);
      return;
    }

    void resumeActiveConsultation();
  }, [isAuthenticated, user?.id, activeSession?.id, activeSession?.clientId, resumeActiveConsultation]);

  // Preserve active consultation session across orientation changes and page refreshes
  useEffect(() => {
    if (activeSession && ['waiting', 'active'].includes(activeSession.status)) {
      try {
        sessionStorage.setItem('oraculos_active_session', JSON.stringify(activeSession));
        localStorage.setItem('oraculos_active_session', JSON.stringify(activeSession));
      } catch {}
    } else {
      try {
        sessionStorage.removeItem('oraculos_active_session');
        localStorage.removeItem('oraculos_active_session');
      } catch {}
    }
  }, [activeSession]);

  const [consultants, setConsultants] = useState<Consultant[]>(INITIAL_CONSULTANTS);
  const [pastSessions, setPastSessions] = useState<ConsultationSession[]>([]);
  const [transactions, setTransactions] = useState<FinancialTransaction[]>([]);
  const [isRechargeModalOpen, setIsRechargeModalOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!activeSession || !['waiting', 'active'].includes(activeSession.status)) return;
    const isVirtual = ehOraculistaDaCasa(activeSession.consultantId);
    if (isVirtual) return;
    let cancelled = false;
    const refreshMessages = async () => {
      try {
        const token = await auth.currentUser?.getIdToken();
        if (!token) return;
        const response = await fetch(`/api/consultations/${encodeURIComponent(activeSession.id)}/messages`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const body = await response.json().catch(() => ({}));
        if (!response.ok || cancelled || !Array.isArray(body.data?.messages)) return;
        const remoteStatus = String(body.data?.status || '');
        if (remoteStatus === 'canceled' || remoteStatus === 'expired') {
          setActiveSession(null);
          window.alert(remoteStatus === 'expired' ? 'O profissional não respondeu a tempo. Seus minutos foram liberados.' : 'O profissional não pôde aceitar agora. Seus minutos foram liberados.');
          return;
        }
        setActiveSession((current) => current && current.id === activeSession.id
          ? {
              ...current,
              status: remoteStatus === 'active' ? 'active' : current.status,
              autoEndsAt: typeof body.data.autoEndsAt === 'string' ? body.data.autoEndsAt : current.autoEndsAt,
              messages: body.data.messages as ChatMessage[],
            }
          : current);
      } catch (error) {
        console.warn('[ORACULOS.TS] Falha temporária ao sincronizar conversa:', error);
      }
    };
    void refreshMessages();
    const interval = window.setInterval(() => { void refreshMessages(); }, activeSession.status === 'waiting' ? 1500 : 2500);
    return () => { cancelled = true; window.clearInterval(interval); };
  }, [activeSession?.id, activeSession?.status, activeSession?.consultantId]);

  useEffect(() => {
    let cancelled = false;
    const loadPublicConsultants = async () => {
      try {
        const response = await fetch('/api/consultants/public');
        const body = await response.json().catch(() => ({}));
        if (cancelled) return;

        const settings = response.ok && body.data?.settings && typeof body.data.settings === 'object'
          ? body.data.settings as Record<string, { pricePerMinute?: number; videoPricePerMinute?: number; videoEnabled?: boolean; active?: boolean }>
          : {};
        const approved = response.ok && Array.isArray(body.data?.approved)
          ? body.data.approved as Consultant[]
          : [];

        setConsultants(() => {
  const normalizeProfileName = (
  value: unknown,
) =>
  typeof value === 'string'
    ? value
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9]+/g, ' ')
        .trim()
        .replace(/\s+/g, ' ')
        .toLowerCase()
    : '';

const seenProfileNames = new Set(
  INITIAL_CONSULTANTS
    .map((item) =>
      normalizeProfileName(item.name),
    )
    .filter(Boolean),
);

const uniqueApproved = approved.filter(
  (profile) => {
    const profileId =
      typeof profile?.id === 'string'
        ? profile.id.trim()
        : '';

    const profileName =
      normalizeProfileName(
        profile?.name,
      );

    if (
      !profileId ||
      !profileName ||
      seenProfileNames.has(
        profileName,
      )
    ) {
      return false;
    }

    seenProfileNames.add(
      profileName,
    );

    return true;
  },
);
  const mergedProfiles = [
    ...INITIAL_CONSULTANTS,
    ...uniqueApproved,
  ];
  const merged = mergedProfiles.filter((profile, index, all) =>
    all.findIndex((candidate) => normalizeProfileName(candidate.name) === normalizeProfileName(profile.name)) === index
  );

  return merged
            .filter((profile) => settings[profile.id]?.active !== false)
            .map((profile) => {
              const remoteSetting = settings[profile.id]?.pricePerMinute;
              const finalPrice = remoteSetting !== undefined ? Number(remoteSetting) : profile.pricePerMinute;
              return {
                ...profile,
                pricePerMinute: Number(finalPrice),
                videoPricePerMinute: Number(settings[profile.id]?.videoPricePerMinute || profile.videoPricePerMinute || finalPrice),
                videoEnabled: settings[profile.id]?.videoEnabled ?? profile.videoEnabled ?? false,
              };
            });
        });
      } catch (error) {
        console.error('[ORACULOS.TS] Falha ao carregar profissionais publicados:', error);
      }
    };
    void loadPublicConsultants();
    const refresh = () => { void loadPublicConsultants(); };
    window.addEventListener('oraculos:consultants-updated', refresh);
    return () => {
      cancelled = true;
      window.removeEventListener('oraculos:consultants-updated', refresh);
    };
  }, []);

  useEffect(() => {
    if (!isAuthenticated || !auth.currentUser) {
      setPastSessions([]);
      setTransactions([]);
      return;
    }

    let cancelled = false;

    const loadPersistedHistory = async () => {
      try {
        const idToken = await auth.currentUser?.getIdToken();

        if (!idToken) return;

        const headers = {
          Authorization: `Bearer ${idToken}`,
        };

        const [walletResponse, sessionsResponse] =
          await Promise.all([
            fetch('/api/finance/wallet-history', { headers }),
            fetch('/api/consultations/history', { headers }),
          ]);

        if (!walletResponse.ok || !sessionsResponse.ok) {
          throw new Error('Falha ao carregar histórico persistido.');
        }

        const walletBody = await walletResponse.json();
        const sessionsBody = await sessionsResponse.json();

        if (cancelled) return;

        const walletHistory = Array.isArray(
          walletBody.data?.history,
        )
          ? (walletBody.data.history as PersistedWalletTransaction[])
          : [];

        setTransactions(
          walletHistory.map((transaction) => ({
            id: String(transaction.id || ''),
            userId: String(transaction.userId || user.id),
            userName: user.name,
            type: transaction.type || 'admin_adjustment',
            // Entrou ou saiu? Vale o saldo antes e depois; sem ele, o tipo do lançamento
            entrada: Number.isFinite(Number(transaction.balanceAfter)) && Number.isFinite(Number(transaction.balanceBefore))
              ? Number(transaction.balanceAfter) >= Number(transaction.balanceBefore)
              : !['consultation_debit', 'refund', 'payout'].includes(String(transaction.type)),
            amount: Number(
              transaction.minutes ?? transaction.amount ?? 0,
            ),
            method: 'wallet_balance',
            status: transaction.status || 'completed',
            date: new Date(
              transaction.createdAt || Date.now(),
            ).toLocaleString('pt-BR'),
            description:
              transaction.reason || 'Movimentação da carteira',
          })),
        );

        const sessionHistory = Array.isArray(
          sessionsBody.data?.history,
        )
          ? (sessionsBody.data.history as PersistedConsultationSession[])
          : [];

        setPastSessions(
          sessionHistory.map((session) => {
            const consultant = INITIAL_CONSULTANTS.find(
              (item) => item.id === session.consultantId,
            );
            const durationMinutes = Math.max(
              1,
              Number(session.durationMinutes || 1),
            );

            return {
              id: String(session.id || ''),
              clientId: String(session.userId || user.id),
              clientName: user.name,
              consultantId: String(session.consultantId || ''),
              consultantName:
                session.consultantName || consultant?.name || 'Consultor',
              consultantAvatar: consultant?.avatar || '',
              oracleType: session.oracleType || 'tarot',
              mode: session.mode || 'chat',
              status: 'completed',
              startTime: new Date(
                session.startedAt || Date.now(),
              ).toLocaleTimeString('pt-BR'),
              endTime: new Date(
                session.endedAt || Date.now(),
              ).toLocaleTimeString('pt-BR'),
              durationSeconds: durationMinutes * 60,
              pricePerMinute: Number(session.pricePerMinute || 0),
              totalCost: Number(session.debitMinutes || 0),
              adminCommission: Number(session.debitMinutes || 0) * 0.3,
              consultantEarnings: Number(session.debitMinutes || 0) * 0.7,
              ratingGiven: session.ratingGiven,
              reviewText: session.reviewText,
              messages: [],
            };
          }),
        );
      } catch (error) {
        console.error(
          '[ORACULOS.TS] Não foi possível sincronizar os históricos:',
          error,
        );
      }
    };

    void loadPersistedHistory();

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, user.id, user.name]);



/*
 * Impede múltiplas chamadas Gemini
 * durante a entrega gradual da resposta.
 */
const isAutoReplyInProgressRef =
  useRef(false);
const isAutoEndInProgressRef = useRef(false);


  /*
   * Timer exclusivamente visual.
   *
   * A duração e a cobrança definitivas
   * são calculadas pelo servidor no
   * encerramento da consulta.
   */
  useEffect(() => {
    if (
      !activeSession ||
      activeSession.status !== 'active'
    ) {
      return;
    }

    const timer =
      window.setInterval(() => {
        setActiveSession(
          (previousSession) => {
            if (
              !previousSession ||
              previousSession.status !==
                'active'
            ) {
              return previousSession;
            }

            const newDuration =
              previousSession.inicioMs
                ? Math.max(0, Math.floor((Date.now() - previousSession.inicioMs) / 1000))
                : previousSession.durationSeconds + 1;

            const currentMinutes =
              Math.max(
                1,
                Math.ceil(
                  newDuration / 60,
                ),
              );

            const estimatedCost =
              Number(
                (
                  currentMinutes *
                  previousSession
                    .pricePerMinute
                ).toFixed(2),
              );

            return {
              ...previousSession,

              durationSeconds:
                newDuration,

              /*
               * Apenas estimativa visual.
               * Não é usada para cobrar.
               */
              totalCost:
                estimatedCost,
            };
          },
        );
      }, 1000);

    return () => {
      window.clearInterval(timer);
    };
  }, [
    activeSession?.id,
    activeSession?.status,
  ]);

  useEffect(() => {
    if (activeSession?.status !== 'active') return;
    const fimSaldo = Date.parse(activeSession.autoEndsAt || '') || Infinity;
    const fimSilencio = ehOraculistaDaCasa(activeSession.consultantId)
      ? (activeSession.ultimaConversaMs || Date.now()) + SEM_MENSAGEM_MS
      : Infinity;
    const limite = Math.min(fimSaldo, fimSilencio);
    if (limite === Infinity) return;
    let timeout = 0;
    const acabou = () => {
      if (isAutoEndInProgressRef.current) return;
      // Resposta no meio do caminho: a pessoa já pagou por ela, então ela chega inteira antes de fechar
      if (isAutoReplyInProgressRef.current && Date.now() - limite < 120_000) {
        timeout = window.setTimeout(acabou, 1000);
        return;
      }
      isAutoEndInProgressRef.current = true;
      void endConsultation(undefined, undefined, fimSilencio < fimSaldo ? 'silencio' : 'saldo').then((fim) => {
        if (!fim.success) timeout = window.setTimeout(acabou, 5000);
      }).finally(() => { isAutoEndInProgressRef.current = false; });
    };
    timeout = window.setTimeout(acabou, Math.max(0, limite - Date.now()));
    return () => window.clearTimeout(timeout);
  }, [activeSession?.id, activeSession?.status, activeSession?.autoEndsAt, activeSession?.ultimaConversaMs]);

  // Simulated automated or Gemini AI responses from the Consultant during chat
  


/** Cada mensagem, enviada ou recebida, recomeça os 5 minutos. */
const marcarConversa = () => setActiveSession((atual) => (atual?.status === 'active' ? { ...atual, ultimaConversaMs: Date.now() } : atual));

const handleAutoReply = async (
  userMsg: string,
) => {
  if (!activeSession) {
    return;
  }

  if (
    isAutoReplyInProgressRef.current
  ) {
    console.warn(
      '[ORACULOS.TS] Mensagem ignorada: o especialista ainda está respondendo.',
    );

    return;
  }

  isAutoReplyInProgressRef.current =
    true;

  const isVirtualAttendant = ehOraculistaDaCasa(activeSession.consultantId);

    if (isVirtualAttendant) {
      const esperaId = `typing_espera_${Date.now()}`;
      const tirarEspera = () => setActiveSession((atual) => (atual ? { ...atual, messages: atual.messages.filter((m) => m.id !== esperaId) } : atual));
      const hora = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
      // Quem espera precisa ver que o atendente está com o jogo na mão.
      setActiveSession((atual) => (atual && atual.status === 'active'
        ? { ...atual, messages: [...atual.messages, { id: esperaId, senderId: activeSession.consultantId, senderName: activeSession.consultantName, text: 'Digitando...', timestamp: hora() }] }
        : atual));
      try {
        const firebaseUser = auth.currentUser;

        if (!firebaseUser) {
          throw new Error(
            'Sua sessão expirou. Saia da conta e entre novamente.',
          );
        }

        const idToken = await firebaseUser.getIdToken(true);

        const res = await fetch('/api/ai/virtual-attendant-chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${idToken}`,
          },
          body: JSON.stringify({
            attendantId: activeSession.consultantId,
            userMessage: userMsg,
            chatHistory: activeSession.messages,
            jogo: activeSession.jogo || null,
            



userProfile: {
  name:
    user.name,

  birthFullName:
    user.birthFullName ||
    user.name,

  birthDate:
    user.birthDate ||
    null,

  birthTime:
    user.doesNotKnowBirthTime
      ? null
      : user.birthTime || null,

  doesNotKnowBirthTime:
    Boolean(
      user.doesNotKnowBirthTime,
    ),

  birthDataConsent:
    Boolean(
      user.birthDataConsent,
    ),
},






            oracleType: activeSession.oracleType,
            timezone: (() => {
              try {
                return Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/Sao_Paulo';
              } catch {
                return 'America/Sao_Paulo';
              }
            })(),
          }),
        });

        const result = await res.json().catch(() => ({}));
        tirarEspera();

        if (!res.ok) {
          throw new Error(
            result.error?.message ||
              'Não foi possível falar com o especialista agora. Tente novamente em instantes.',
          );
        }










if (
  result.success &&
  result.data?.responseMessage
) {
  setActiveSession((atual) => (atual ? { ...atual, jogo: result.data.jogo || null } : atual));
  const sleep = (
    milliseconds: number,
  ) =>
    new Promise<void>((resolve) => {
      window.setTimeout(
        resolve,
        milliseconds,
      );
    });

  const receivedChunks =
    Array.isArray(
      result.data.responseChunks,
    )
      ? result.data.responseChunks
          .map(
            (
              chunk: {
                index?: number;
                text?: string;
              },
            ) => ({
              index:
                Number(
                  chunk.index,
                ) || 0,

              text:
                String(
                  chunk.text || '',
                ).trim(),
            }),
          )
          .filter(
            (
              chunk: {
                index: number;
                text: string;
              },
            ) =>
              Boolean(
                chunk.text,
              ),
          )
          .sort(
            (
              firstChunk: {
                index: number;
              },
              secondChunk: {
                index: number;
              },
            ) =>
              firstChunk.index -
              secondChunk.index,
          )
      : [];

  const responseChunks =
    receivedChunks.length > 0
      ? receivedChunks
      : [
          {
            index: 0,
            text: String(
              result.data
                .responseMessage,
            ).trim(),
          },
        ];

  const sessionConsultantId =
    activeSession.consultantId;

  const sessionConsultantName =
    activeSession.consultantName;

  for (
  let chunkIndex = 0;
  chunkIndex <
  responseChunks.length;
  chunkIndex += 1
) {

const chunk =
      responseChunks[
        chunkIndex
      ];

    const typingMessageId =
      `typing_${Date.now()}_${chunkIndex}`;

    const typingMessage:
  ChatMessage = {
  id:
    typingMessageId,

  senderId:
    sessionConsultantId,

  senderName:
    sessionConsultantName,

  text:
    'Digitando.',

  timestamp:
    new Date()
      .toLocaleTimeString('pt-BR',
        {
          hour: '2-digit',
          minute: '2-digit',
        },
      ),
};

    setActiveSession(
  (previousSession) => {
    if (
      !previousSession ||
      previousSession.status !==
        'active'
    ) {
      return previousSession;
    }

    return {
      ...previousSession,

      messages: [
        ...previousSession
          .messages,

        typingMessage,
      ],
    };
  },
);

/*
 * Alterna visualmente:
 * Digitando.
 * Digitando..
 * Digitando...
 */
let typingDotStep = 1;

const typingAnimationInterval =
  window.setInterval(() => {
    typingDotStep =
      typingDotStep >= 3
        ? 1
        : typingDotStep + 1;

    const animatedTypingText =
      `Digitando${'.'.repeat(
        typingDotStep,
      )}`;

    setActiveSession(
      (previousSession) => {
        if (
          !previousSession ||
          previousSession.status !==
            'active'
        ) {
          return previousSession;
        }

        return {
          ...previousSession,

          messages:
            previousSession.messages.map(
              (message) =>
                message.id ===
                typingMessageId
                  ? {
                      ...message,

                      text:
                        animatedTypingText,
                    }
                  : message,
            ),
        };
      },
    );
  }, 450);

/*
 * Tempo proporcional ao tamanho do
 * trecho, com pequena variação para
 * não parecer um relógio mecânico.
 */
const baseTypingTime =
  chunk.text.length * 9;

const randomVariation =
  Math.floor(
    Math.random() * 300,
  );

const typingDelay =
  Math.min(
    2600,
    Math.max(
      700,
      baseTypingTime +
        randomVariation,
    ),
  );

await sleep(
  typingDelay,
);

window.clearInterval(
  typingAnimationInterval,
);
    const consultantReply:
      ChatMessage = {
      id:
        `msg_${Date.now()}_${chunkIndex}`,

      senderId:
        sessionConsultantId,

      senderName:
        sessionConsultantName,

      text:
        chunk.text,

      timestamp:
        new Date()
          .toLocaleTimeString('pt-BR',
            {
              hour: '2-digit',
              minute: '2-digit',
            },
          ),
    };

    setActiveSession(
      (previousSession) => {
        if (
          !previousSession
        ) {
          return null;
        }

        /*
         * Remove “Digitando...” e insere
         * o trecho real no mesmo momento.
         */
        const messagesWithoutTyping =
          previousSession.messages
            .filter(
              (message) =>
                message.id !==
                typingMessageId,
            );

        if (
          previousSession.status !==
          'active'
        ) {
          return {
            ...previousSession,

            messages:
              messagesWithoutTyping,
          };
        }

        return {
          ...previousSession,

          messages: [
            ...messagesWithoutTyping,

            consultantReply,
          ],
        };
      },
    );

    /*
     * Pequena pausa natural antes do
     * próximo “Digitando...”.
     */
    if (
  chunkIndex <
  responseChunks.length - 1
) {
  await sleep(
    250 +
      Math.floor(
        Math.random() * 250,
      ),
  );
}
}

isAutoReplyInProgressRef.current =
  false;
marcarConversa();

return;
}


    } catch (err) {
      isAutoReplyInProgressRef.current = false;
      marcarConversa();
      console.warn('Erro na resposta do atendente virtual:', err);
      tirarEspera();
      // A pessoa nunca fica sem retorno: vê o motivo e pode mandar de novo.
      const aviso = err instanceof Error && !/fetch|network/i.test(err.message) ? err.message : 'A conexão falhou. Mande a mensagem de novo, por favor.';
      setActiveSession((atual) => (atual && atual.status === 'active'
        ? { ...atual, messages: [...atual.messages, { id: `aviso_${Date.now()}`, senderId: 'system', senderName: 'ORACULOS.TS', text: aviso, timestamp: hora(), isSystem: true }] }
        : atual));
    }
  } else {
    // For Human Specialists: Record user message and wait for human operator in real-time
    isAutoReplyInProgressRef.current = false;
  }
  };

  const startConsultation = async (
    consultant: Consultant,
    oracle: OracleType,
    mode: 'chat' | 'video',
  ): Promise<{
    success: boolean;
    message?: string;
  }> => {
    // If not authenticated or guest, open auth modal immediately
    if (!isAuthenticated || !user || user.id === 'guest') {
      try {
        sessionStorage.setItem(
          'oraculos_pending_consultation',
          JSON.stringify({ consultantId: consultant.id, oracle, mode })
        );
      } catch {}
      window.dispatchEvent(new CustomEvent('oraculos:abrir-cadastro', { detail: 'login' }));
      return {
        success: false,
        message: 'Entre na sua conta para iniciar a consulta.',
      };
    }

    const effectivePrice = Number(consultant.pricePerMinute || 3.5);
    const balance = Number(user.minuteBalance ?? 0);

    if (balance < effectivePrice && balance <= 0) {
      setIsRechargeModalOpen(true);
      return {
        success: false,
        message: 'Saldo insuficiente. Recarregue minutos para conversar com este especialista.',
      };
    }

    const firebaseUser = auth.currentUser;
const consultationId = `sess_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
let serverPricePerMinute = effectivePrice;
let serverStartedAt = new Date().toISOString();
let serverSessionStatus: 'active' | 'waiting' = 'active';
let serverExpiresAt = '';
let serverAutoEndsAt: string | undefined;

if (!firebaseUser) {
  return {
    success: false,
    message: 'Sua sessão expirou. Entre novamente para iniciar a consulta.',
  };
}

try {
  const idToken = await firebaseUser.getIdToken(true);

  const response = await fetch('/api/finance/start-consultation', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({
      consultationId,
      consultantId: consultant.id,
      oracleType: oracle,
      mode,
    }),
  });

  const body = await response.json().catch(() => ({}));

  if (!response.ok || !body.success) {
    if (body.error?.code === 'INSUFFICIENT_FUNDS') {
      setIsRechargeModalOpen(true);
    }

    if (body.error?.code === 'ACTIVE_CONSULTATION_EXISTS') {
      const resumed = await resumeActiveConsultation();
      if (resumed) {
        return { success: true, message: 'Consulta ativa retomada.' };
      }
    }

    return {
      success: false,
      message:
        body.error?.message ||
        'Não foi possível iniciar a consulta com segurança.',
    };
  }

  const officialPrice = Number(body.data?.pricePerMinute);

  if (Number.isFinite(officialPrice) && officialPrice > 0) {
    serverPricePerMinute = officialPrice;
  }

  if (
    typeof body.data?.startedAt === 'string' &&
    body.data.startedAt
  ) {
    serverStartedAt = body.data.startedAt;
  }
  const duraMs = Date.parse(String(body.data?.autoEndsAt || '')) - Date.parse(String(body.data?.startedAt || ''));
  if (Number.isFinite(duraMs)) serverAutoEndsAt = new Date(Date.now() + duraMs).toISOString();
  if (body.data?.status === 'requested') {
    serverSessionStatus = 'waiting';
    serverExpiresAt = String(body.data?.expiresAt || '');
  }
} catch (error) {
  console.error(
    '[ORACULOS.TS] Falha ao registrar consulta no servidor:',
    error,
  );

  return {
    success: false,
    message:
      'Não foi possível conectar ao servidor para iniciar a consulta. Tente novamente.',
  };
}

const initialMessage: ChatMessage = {


      id: `msg_${Date.now()}`,
      senderId: 'system',
      senderName: 'ORACULOS.TS',
      

text: serverSessionStatus === 'waiting'
  ? `Solicitação enviada para ${consultant.name}. Aguarde o profissional aceitar. Nenhum minuto será consumido antes do aceite.`
  : `Conexão espiritual iniciada com ${consultant.name}. Atendimento por ${mode === 'chat' ? 'chat' : 'chamada de vídeo'}. Consumo: ${dec(serverPricePerMinute)} min do saldo por minuto de atendimento.`,


timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      isSystem: true,
    };

    const welcomeConsultantMsg: ChatMessage = {
      id: `msg_welcome_${Date.now()}`,
      senderId: consultant.id,
      senderName: consultant.name,
      text: montarBoasVindas({
        nomeConsulente: user.name,
        saudacaoAtendente: VIRTUAL_PROFILES.find(
          (p) => p.id === String(consultant.id).replace(/^c_/, ''),
        )?.greeting,
        oraculo: String(oracle),
      }),
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    };

    const newSession: ConsultationSession = {
  id: consultationId,
      clientId: user.id,
      clientName: user.name,
      consultantId: consultant.id,
      consultantName: consultant.name,
      consultantAvatar: consultant.avatar,
      oracleType: oracle,
      mode,
      status: serverSessionStatus,
      startTime:
  new Date(
    serverStartedAt,
  ).toLocaleTimeString('pt-BR',
    {
      hour: '2-digit',
      minute: '2-digit',
    },
  ),
      inicioMs: Date.now(),
      ultimaConversaMs: Date.now(),
      autoEndsAt: serverAutoEndsAt,
      durationSeconds: 0,
      pricePerMinute:
  serverPricePerMinute,
      totalCost: 0,
      adminCommission: 0,
      consultantEarnings: 0,
      messages: serverSessionStatus === 'active' ? [initialMessage, welcomeConsultantMsg] : [initialMessage],
    };

    if (serverExpiresAt) {
      (newSession as ConsultationSession & { expiresAt?: string }).expiresAt = serverExpiresAt;
    }

    setActiveSession(newSession);

    // Update consultant status to 'busy'
    setConsultants((prev) =>
      prev.map((c) => (c.id === consultant.id ? { ...c, status: 'busy' } : c))
    );

    return { success: true };
  };

  



const sendMessage = (text: string): boolean => {
  const cleanText =
    text.trim();

  if (
    !activeSession ||
    !cleanText
  ) {
    return false;
  }

  /*
   * Enquanto o especialista estiver
   * digitando, nenhuma nova mensagem
   * entra no histórico nem gera chamada.
   */
  if (
    isAutoReplyInProgressRef.current
  ) {
    console.warn(
      '[ORACULOS.TS] Aguarde o especialista concluir a resposta.',
    );

    return false;
  }

  const userMessage:
    ChatMessage = {
    id:
      `msg_${Date.now()}`,

    senderId:
      user.id,

    senderName:
      user.name,

    text:
      cleanText,

    timestamp:
      new Date()
        .toLocaleTimeString('pt-BR',
          {
            hour: '2-digit',
            minute: '2-digit',
          },
        ),
  };

  const isVirtual = ehOraculistaDaCasa(activeSession.consultantId);
  if (!isVirtual) {
    const sessionId = activeSession.id;
    void (async () => {
      try {
        const token = await auth.currentUser?.getIdToken();
        if (!token) throw new Error('Sessão expirada. Entre novamente.');
        const response = await fetch(`/api/consultations/${encodeURIComponent(sessionId)}/messages`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({ text: cleanText }),
        });
        const body = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(body.error?.message || 'Não foi possível enviar a mensagem.');
        const persisted = body.data?.message as ChatMessage;
        setActiveSession((current) => current && current.id === sessionId
          ? { ...current, messages: [...current.messages.filter((item) => item.id !== persisted.id), persisted] }
          : current);
      } catch (error) {
        console.error('[ORACULOS.TS] Falha ao enviar mensagem:', error);
      }
    })();
    return;
  }

  setActiveSession(
    (previousSession) => {
      if (!previousSession) {
        return null;
      }

      return {
        ...previousSession,

        messages: [
          ...previousSession
            .messages,

          userMessage,
        ],
      };
    },
  );

  marcarConversa();
  handleAutoReply(
    cleanText,
  );
  return true;
};

  const cancelPendingConsultation = async (): Promise<{ success: boolean; message?: string }> => {
    if (!activeSession || activeSession.status !== 'waiting') return { success: false, message: 'Não existe solicitação aguardando cancelamento.' };
    try {
      const token = await auth.currentUser?.getIdToken(true);
      if (!token) return { success: false, message: 'Sua sessão expirou. Entre novamente.' };
      const response = await fetch(`/api/consultations/${encodeURIComponent(activeSession.id)}/cancel`, {
        method: 'POST', headers: { Authorization: `Bearer ${token}` },
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) return { success: false, message: body.error?.message || 'Não foi possível cancelar a solicitação.' };
      setActiveSession(null);
      return { success: true };
    } catch {
      return { success: false, message: 'Falha de conexão ao cancelar. Tente novamente.' };
    }
  };






  /** Abre um jogo de verdade: o atendente do site abre e lê; para o profissional, a mesa entra na conversa. */
  const drawOracleCard = async () => {
    if (!activeSession || activeSession.status !== 'active') return;
    if (ehOraculistaDaCasa(activeSession.consultantId)) {
      sendMessage('Abra um jogo novo para mim.');
      return;
    }
    try {
      const token = await auth.currentUser?.getIdToken();
      const response = await fetch('/api/oracle/open-table', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token || ''}` },
        body: JSON.stringify({
          oracleType: activeSession.oracleType,
          fullName: user.birthFullName || user.name,
          birthDate: user.birthDate,
          birthTime: user.doesNotKnowBirthTime ? null : user.birthTime,
        }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok || !body.data?.table) throw new Error(body.error?.message || 'Não foi possível abrir o jogo agora. Tente de novo.');
      // Vai como mensagem da consulta: a pessoa e o profissional veem a mesma mesa.
      sendMessage(`Minha mesa:\n${body.data.table}`.slice(0, 2000));
    } catch (error) {
      window.alert(error instanceof Error ? error.message : 'Não foi possível abrir o jogo agora. Tente de novo.');
    }
  };
const endConsultation = async (
  rating?: number,
  reviewText?: string,
  terminouPor?: 'saldo' | 'silencio',
): Promise<{
  success: boolean;
  message?: string;
}> => {
  if (!activeSession) {
    return {
      success: false,
      message:
        'Nenhuma consulta ativa foi encontrada.',
    };
  }

  const sessionToFinish =
    activeSession;

  try {
    const firebaseUser =
      auth.currentUser;

    if (!firebaseUser) {
      return {
        success: false,
        message:
          'Sua sessão expirou. Entre novamente para encerrar a consulta com segurança.',
      };
    }

    const idToken =
      await firebaseUser
        .getIdToken(true);

    /*
     * O frontend envia somente a
     * identidade da consulta.
     *
     * Não envia preço, duração
     * nem valor a cobrar.
     */
    const response =
      await fetch(
        '/api/finance/debit-consultation',
        {
          method: 'POST',

          headers: {
            'Content-Type':
              'application/json',

            Authorization:
              `Bearer ${idToken}`,
          },

          body: JSON.stringify({
            consultantId:
              sessionToFinish
                .consultantId,

            consultationId:
              sessionToFinish.id,
            rating,
            reviewText,
          }),
        },
      );

    const body =
      await response
        .json()
        .catch(() => ({}));

    if (
      !response.ok ||
      !body.success
    ) {
      return {
        success: false,

        message:
          body.error?.message ||
          'Não foi possível encerrar a consulta com segurança.',
      };
    }

    /*
     * Todos os valores financeiros
     * abaixo vêm do servidor.
     */
    const serverDebitMinutes =
      Number(
        body.data?.debitMinutes,
      );

    const serverDurationMinutes =
      Number(
        body.data?.durationMinutes,
      );

    const serverPricePerMinute =
      Number(
        body.data?.pricePerMinute,
      );

    const serverBalance =
      Number(
        body.data?.balanceAfter,
      );

    const transactionId =
      typeof body.data
        ?.transactionId ===
        'string'
        ? body.data
            .transactionId
            .trim()
        : '';

    if (
      !Number.isFinite(
        serverDebitMinutes,
      ) ||
      serverDebitMinutes < 0 ||

      !Number.isFinite(
        serverDurationMinutes,
      ) ||
      serverDurationMinutes < 1 ||

      !Number.isFinite(
        serverPricePerMinute,
      ) ||
      serverPricePerMinute <= 0 ||

      !Number.isFinite(
        serverBalance,
      ) ||
      serverBalance < 0 ||

      !transactionId
    ) {
      console.error(
        '[ORACULOS.TS] Resposta financeira inválida do servidor:',
        body.data,
      );

      return {
        success: false,

        message:
          'O servidor retornou dados financeiros inválidos. A tela foi mantida aberta para evitar inconsistência.',
      };
    }

    const processedAtValue =
      typeof body.data
        ?.processedAt ===
        'string'
        ? body.data
            .processedAt
        : '';

    const processedAtDate =
      new Date(
        processedAtValue,
      );

    const safeProcessedAtDate =
      Number.isFinite(
        processedAtDate.getTime(),
      )
        ? processedAtDate
        : new Date();

    const cappedByBalance =
      body.data?.cappedByBalance ===
      true;

    /*
     * Sincroniza imediatamente
     * a carteira local com o
     * saldo confirmado no servidor.
     */
    syncMinuteBalance(
      serverBalance,
    );

    /*
     * Comissão exibida no frontend.
     * A base financeira usada aqui
     * é exclusivamente o débito
     * confirmado pelo servidor.
     */
    const currentConsultant =
      consultants.find(
        (consultant) =>
          consultant.id ===
          sessionToFinish
            .consultantId,
      );

    const configuredConsultantShare =
      Number(
        currentConsultant
          ?.commissionRate ??
          0.70,
      );

    const consultantShareRate =
      Number.isFinite(
        configuredConsultantShare,
      ) &&
      configuredConsultantShare > 0 &&
      configuredConsultantShare <= 1
        ? configuredConsultantShare
        : 0.70;

    const adminShareRate =
      1 -
      consultantShareRate;

    const adminCommission =
      Number(
        (
          serverDebitMinutes *
          adminShareRate
        ).toFixed(2),
      );

    const consultantEarnings =
      Number(
        (
          serverDebitMinutes *
          consultantShareRate
        ).toFixed(2),
      );

    const completedSession:
      ConsultationSession = {
      ...sessionToFinish,

      status:
        'completed',

      endTime:
        safeProcessedAtDate
          .toLocaleTimeString('pt-BR',
            {
              hour: '2-digit',
              minute: '2-digit',
            },
          ),

      /*
       * Converte os minutos oficiais
       * para a representação local
       * utilizada pela interface.
       */
      durationSeconds:
        serverDurationMinutes *
        60,

      pricePerMinute:
        serverPricePerMinute,

      totalCost:
        serverDebitMinutes,

      adminCommission,

      consultantEarnings,

      ratingGiven:
        rating,

      reviewText,
    };

    const debitTx:
      FinancialTransaction = {
      id:
        transactionId,

      userId:
        user.id,

      userName:
        user.name,

      type:
        'consultation_debit',

      amount:
        serverDebitMinutes,

      method:
        'wallet_balance',

      status:
        'completed',

      date:
        safeProcessedAtDate
          .toLocaleString('pt-BR'),

      description:
        cappedByBalance
          ? `Atendimento (${serverDurationMinutes} min) com ${sessionToFinish.consultantName} — cobrança limitada ao saldo disponível`
          : `Atendimento (${serverDurationMinutes} min) com ${sessionToFinish.consultantName}`,
    };

    setTransactions(
      (previous) => [
        debitTx,
        ...previous,
      ],
    );

    setPastSessions(
      (previous) => [
        completedSession,
        ...previous,
      ],
    );

    setConsultants(
      (previous) =>
        previous.map(
          (consultant) => {
            if (
              consultant.id !==
              sessionToFinish
                .consultantId
            ) {
              return consultant;
            }

            const newReviews =
              rating &&
              reviewText
                ? [
                    {
                      id:
                        `rev_${Date.now()}`,

                      clientName:
                        user.name,

                      rating,

                      comment:
                        reviewText,

                      date:
                        safeProcessedAtDate
                          .toLocaleDateString(
                            'pt-BR',
                          ),

                      oracleUsed:
                        sessionToFinish
                          .oracleType,
                    },

                    ...consultant
                      .reviews,
                  ]
                : consultant.reviews;

            return {
              ...consultant,

              status:
                'online',

              totalConsultations:
                consultant
                  .totalConsultations +
                1,

              totalEarned:
                (
                  consultant
                    .totalEarned ||
                  0
                ) +
                consultantEarnings,

              reviews:
                newReviews,
            };
          },
        ),
    );

    if (terminouPor) {
      // A sala fica aberta para a pessoa ler tudo com calma; já não gasta nada
      setActiveSession((atual) => (atual && atual.id === sessionToFinish.id
        ? { ...completedSession, messages: [...atual.messages, {
            id: `fim_${Date.now()}`, senderId: 'system', senderName: 'ORACULOS.TS', isSystem: true,
            timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
            text: terminouPor === 'silencio'
              ? 'A consulta parou sozinha depois de 5 minutos sem mensagem, para não gastar o seu saldo. Leia tudo com calma: nada mais está sendo gasto.'
              : 'O seu saldo de minutos terminou e a consulta foi encerrada. Leia tudo com calma: nada mais está sendo gasto.',
          }] }
        : atual));
      return { success: true };
    }

    setActiveSession(null);

    /*
     * Se a cobrança precisou ser
     * limitada ao saldo disponível,
     * oferece recarga somente após
     * encerrar a sessão corretamente.
     */
    if (cappedByBalance) {
      setIsRechargeModalOpen(
        true,
      );
    }

    return {
      success: true,
    };
  } catch (error) {
    console.error(
      '[ORACULOS.TS] Falha ao finalizar consulta:',
      error,
    );

    return {
      success: false,

      message:
        'Falha de conexão ao registrar o encerramento. A consulta continua aberta para permitir nova tentativa segura.',
    };
  }
};




  const addTransaction = (
  tx: FinancialTransaction,
) => {
  setTransactions((prev) => [
    tx,
    ...prev,
  ]);
};

  /** Sai da sala depois do fim do saldo. */
  const sairDaSala = (recarregar = false) => {
    setActiveSession(null);
    if (recarregar) setIsRechargeModalOpen(true);
  };

  const updateConsultantStatus = (consultantId: string, status: 'online' | 'busy' | 'offline') => {
    setConsultants((prev) =>
      prev.map((c) => (c.id === consultantId ? { ...c, status } : c))
    );
  };

  const updateConsultantPrice = (consultantId: string, newPrice: number) => {
    setConsultants((prev) =>
      prev.map((c) => (c.id === consultantId ? { ...c, pricePerMinute: newPrice } : c))
    );
  };

  return (
    <ConsultationContext.Provider
      value={{
        activeSession,
        consultants,
        pastSessions,
        transactions,
        isRechargeModalOpen,
        setIsRechargeModalOpen,
        startConsultation,
        sendMessage,
        cancelPendingConsultation,
        drawOracleCard,
        endConsultation,
        addTransaction,
        marcarConversa,
        sairDaSala,
        updateConsultantStatus,
        updateConsultantPrice,
      }}
    >
      {children}
    </ConsultationContext.Provider>
  );
};

export const useConsultation = () => {
  const context = useContext(ConsultationContext);
  if (!context) {
    throw new Error('useConsultation must be used within a ConsultationProvider');
  }
  return context;
};
