/** Textos legais (termos, privacidade, cookies, reembolso e exclusão de conta). */
export type LegalDocType = 'termos' | 'privacidade' | 'cookies' | 'reembolso' | 'excluir-conta';

const ATUALIZADO = '25 de Dezembro de 2026';

export const LEGAL_DOCS: Record<LegalDocType, {
  title: string;
  h1: string;
  subtitle: string;
  canonical: string;
  lastUpdated: string;
  sections: { title: string; content: string[] }[];
}> = {
  termos: {
    title: 'Termos de Uso do Site ORACULOS.TS',
    h1: 'Termos de Uso',
    subtitle: 'As regras de uso do ORACULOS.TS: cadastro, minutos, consultas, conduta e responsabilidades de cada parte, em linguagem clara.',
    canonical: '/termos',
    lastUpdated: ATUALIZADO,
    sections: [
      {
        title: '1. Quem somos e o que é o serviço',
        content: [
          'O ORACULOS.TS é operado pelo Portal Vip Brasil. O site e o aplicativo oferecem consultas de Tarot, Baralho Cigano, Cartas de São Cipriano, Búzios, Ifá, Runas, I Ching, Astrologia, Numerologia, Cristais e Mesa Radiônica, por chat ou vídeo, além de artigos e conteúdos sobre essas tradições.',
          'O serviço é de entretenimento e orientação espiritual. Nenhuma leitura substitui médico, psicólogo, advogado ou consultor financeiro, e nenhuma leitura garante resultado.',
        ],
      },
      {
        title: '2. Como são os atendimentos',
        content: [
          'Os oraculistas da casa são personagens do site. No chat com eles, o jogo é aberto na hora e lido com base no livro da casa.',
          'Nas consultas com profissionais cadastrados, a conversa começa depois que o profissional aceita o chamado.',
        ],
      },
      {
        title: '3. Cadastro e idade mínima',
        content: [
          'O uso é permitido a maiores de 18 anos. Ao se cadastrar, você declara ter essa idade e informar dados verdadeiros.',
          'A conta é pessoal. Guarde a sua senha e avise o suporte se notar um acesso que não reconhece.',
        ],
      },
      {
        title: '4. Minutos, preços e pagamento',
        content: [
          'As consultas usam minutos pré-pagos. O preço de cada pacote aparece antes da compra, e o consumo por minuto de cada oraculista aparece no perfil dele.',
          'O tempo começa a contar quando a consulta é iniciada e para quando ela é encerrada por você, pelo profissional ou pelo fim do saldo. Com os oraculistas da casa, ela também para sozinha depois de 5 minutos sem mensagem.',
          'Os pagamentos são processados pelo Mercado Pago. Não recebemos nem guardamos o número do seu cartão.',
          'Cupons e bônus valem uma vez por pessoa e não podem ser trocados por dinheiro.',
        ],
      },
      {
        title: '5. Planos especiais e livro digital',
        content: [
          'Os planos especiais, como o jogo de tarot com profissional, são contratados separadamente e têm o prazo e as condições descritos na tela da compra.',
          'O livro digital é vendido em PDF, com pagamento único. A compra do livro não dá minutos no site.',
        ],
      },
      {
        title: '6. O que não é permitido',
        content: [
          'Usar o serviço para ameaçar, perseguir, difamar ou enganar outra pessoa; enviar conteúdo ilegal ou de exploração de crianças e adolescentes; tentar burlar pagamentos, cupons ou a segurança do site; ou copiar e revender o conteúdo.',
          'Contas que descumprirem estas regras podem ser suspensas, com aviso e direito de resposta pelo suporte.',
        ],
      },
      {
        title: '7. Denúncia de conteúdo',
        content: [
          'Se uma resposta parecer ofensiva, perigosa ou errada, avise pela página Ajuda e Privacidade, na categoria Denunciar uma resposta. Toda denúncia é lida.',
        ],
      },
      {
        title: '8. Saúde e emergência',
        content: [
          'Nunca interrompa remédio ou tratamento por causa de uma leitura. Em sofrimento emocional, ligue 188 (CVV), de graça e a qualquer hora. Em emergência, ligue 192 (SAMU) ou 190 (Polícia). Violência contra a mulher: 180.',
        ],
      },
      {
        title: '9. Mudanças e lei aplicável',
        content: [
          'Estes termos podem ser atualizados; a data no topo mostra a versão em vigor. Mudanças importantes são avisadas no site.',
          'Vale a lei brasileira, incluindo o Código de Defesa do Consumidor. O foro é o do domicílio do consumidor.',
        ],
      },
    ],
  },
  privacidade: {
    title: 'Política de Privacidade do ORACULOS.TS',
    h1: 'Política de Privacidade',
    subtitle: 'Quais dados o ORACULOS.TS usa, para quê, com quem são compartilhados, por quanto tempo ficam guardados e como exercer os seus direitos.',
    canonical: '/privacidade',
    lastUpdated: ATUALIZADO,
    sections: [
      {
        title: '1. Quem cuida dos seus dados',
        content: [
          'O controlador dos dados é o Portal Vip Brasil, responsável pelo site e pelo aplicativo ORACULOS.TS. O tratamento segue a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).',
        ],
      },
      {
        title: '2. Dados que usamos e para quê',
        content: [
          'Cadastro: nome, e-mail, telefone e senha (guardada de forma cifrada pelo Google Firebase), para criar e proteger a sua conta.',
          'Dados de nascimento: nome completo de nascimento, data e, se você souber, a hora. São a base das leituras. Se você escrever a cidade de nascimento na conversa, ela é usada para calcular o Ascendente.',
          'Consultas: o que você escreve, o jogo que saiu e a resposta, para manter a conversa, mostrar o seu histórico e resolver reclamações.',
          'Dados de outras pessoas: se você citar alguém, informe só o necessário para a leitura.',
          'Pagamentos: valor, data, situação e número do pagamento. O cartão é digitado no Mercado Pago e não passa por nós.',
          'Segurança: endereço IP, registros de acesso e um identificador do aparelho, para evitar fraude e uso repetido de cupons.',
          'Foto, câmera e microfone: só quando você escolhe enviar uma foto ou fazer uma consulta por vídeo.',
        ],
      },
      {
        title: '3. Bases legais',
        content: [
          'Usamos os dados para cumprir o contrato com você, para cumprir obrigações legais e fiscais, por legítimo interesse na segurança do serviço e, quando a lei exige, com o seu consentimento.',
        ],
      },
      {
        title: '4. Com quem os dados são compartilhados',
        content: [
          'Google Firebase: conta, banco de dados e arquivos.',
          'Vercel: hospedagem do site.',
          'Google: recebe e processa o texto das consultas com os oraculistas da casa para gerar as respostas. Vão apenas o nome, os dados de nascimento, a conversa e o jogo. Não vão senha, telefone nem dados de pagamento.',
          'Mercado Pago: pagamentos.',
          'Jitsi Meet: chamadas de vídeo. A chamada não é gravada por nós.',
          'Profissional escolhido por você: recebe o seu nome e as mensagens da consulta com ele.',
          'Alguns desses serviços guardam dados fora do Brasil, com as garantias previstas na lei. Não vendemos dados e não usamos os seus dados para propaganda.',
        ],
      },
      {
        title: '5. Segurança e tempo de guarda',
        content: [
          'O tráfego é cifrado (HTTPS), e o banco de dados só permite acesso autorizado. Administradores abrem uma conversa apenas para tratar reclamação, fraude ou pedido de suporte, e esse acesso fica registrado.',
          'Os dados ficam guardados enquanto a conta existir. Quando você exclui a conta, eles são apagados. Os registros de pagamento são mantidos sem o seu nome, e-mail ou identificador, pelo prazo que a lei fiscal exige.',
        ],
      },
      {
        title: '6. Seus direitos',
        content: [
          'Você pode confirmar se usamos os seus dados, ver, corrigir, baixar uma cópia, pedir informação sobre compartilhamento, retirar um consentimento e excluir a conta.',
          'A cópia dos dados e a exclusão são feitas por você mesmo, na página Excluir conta e dados, sem precisar esperar. Para os outros pedidos, use o formulário da página Ajuda e Privacidade. Você também pode procurar a Autoridade Nacional de Proteção de Dados (ANPD).',
        ],
      },
      {
        title: '7. Crianças e adolescentes',
        content: [
          'O serviço é só para maiores de 18 anos. Se soubermos de uma conta de menor, ela é excluída.',
        ],
      },
      {
        title: '8. Contato de privacidade',
        content: [
          'O canal do encarregado pela proteção de dados é o formulário da página Ajuda e Privacidade, categoria Privacidade e dados. Você recebe um número de protocolo na hora.',
        ],
      },
    ],
  },
  cookies: {
    title: 'Política de Cookies do ORACULOS.TS',
    h1: 'Política de Cookies',
    subtitle: 'O que o ORACULOS.TS guarda no seu aparelho: só o necessário para o site funcionar, sem cookies de propaganda e sem rastreamento.',
    canonical: '/cookies',
    lastUpdated: ATUALIZADO,
    sections: [
      {
        title: '1. O que são cookies e armazenamento local',
        content: ['São pequenos dados que o navegador ou o aplicativo guarda no seu aparelho para que o site lembre de você entre uma tela e outra.'],
      },
      {
        title: '2. O que usamos',
        content: [
          'Conta: o Google Firebase guarda a sua entrada para você não precisar digitar a senha toda vez.',
          'Consulta em andamento: guardamos a conversa aberta para ela não se perder se a página for recarregada.',
          'Segurança: um identificador do aparelho evita que o mesmo cupom seja usado várias vezes.',
          'Anúncios do livro da casa: guardamos qual já apareceu, para não repetir. Isso fica só no seu aparelho.',
          'Carregamento rápido: imagens e telas públicas ficam guardadas para abrir mais depressa e funcionar com sinal fraco.',
          'Todos esses itens são necessários para o serviço. Por isso não há aviso de aceite: não usamos cookies de propaganda nem de contagem de visitas.',
        ],
      },
      {
        title: '3. Serviços de terceiros',
        content: [
          'O Mercado Pago usa os próprios cookies na página de pagamento, e o Jitsi Meet, durante a chamada de vídeo. As letras do site são carregadas do Google Fonts, que recebe o endereço IP do seu aparelho.',
        ],
      },
      {
        title: '4. Como apagar',
        content: [
          'Você pode limpar esses dados nas configurações do navegador ou do aplicativo. Será preciso entrar de novo na conta.',
        ],
      },
    ],
  },
  reembolso: {
    title: 'Política de Reembolso e Cancelamento de Minutos',
    h1: 'Política de Cancelamento e Reembolso',
    subtitle: 'Como pedir o reembolso de minutos não usados em até 7 dias, o que acontece em falhas técnicas e em quanto tempo o dinheiro volta para você.',
    canonical: '/reembolso',
    lastUpdated: ATUALIZADO,
    sections: [
      {
        title: '1. Arrependimento em até 7 dias',
        content: [
          'Pelo artigo 49 do Código de Defesa do Consumidor, você pode desistir da compra em até 7 dias corridos e receber de volta o valor dos minutos que não usou.',
        ],
      },
      {
        title: '2. Falha técnica',
        content: [
          'Se uma consulta for interrompida por falha nossa, conte o que aconteceu pelo suporte. Conferimos o registro da consulta e devolvemos os minutos do período afetado.',
        ],
      },
      {
        title: '3. Planos especiais e livro digital',
        content: [
          'O plano especial pode ser cancelado em até 7 dias, desde que o jogo ainda não tenha sido realizado.',
          'O livro digital segue o mesmo prazo de 7 dias a partir da compra.',
        ],
      },
      {
        title: '4. Como pedir e quando recebe',
        content: [
          'Abra um chamado na página Ajuda e Privacidade, categoria Reembolso, com o e-mail da conta e a data da compra.',
          'Depois de aprovado, o estorno é feito pelo Mercado Pago na mesma forma de pagamento. O Pix costuma voltar em até 2 dias úteis; no cartão, o prazo depende da operadora.',
        ],
      },
    ],
  },
  'excluir-conta': {
    title: 'Excluir Conta e Dados: ORACULOS.TS',
    h1: 'Excluir a minha conta e os meus dados',
    subtitle: 'Como excluir a sua conta do ORACULOS.TS, pelo site ou pelo aplicativo, o que é apagado, o que a lei manda guardar e em quanto tempo.',
    canonical: '/excluir-conta',
    lastUpdated: ATUALIZADO,
    sections: [
      {
        title: 'Como excluir agora',
        content: [
          '1. Entre na sua conta.',
          '2. Abra esta página, ou vá em Minha conta e toque em Excluir minha conta.',
          '3. Digite EXCLUIR e confirme. A exclusão acontece na hora e não tem volta.',
        ],
      },
      {
        title: 'O que é apagado',
        content: [
          'Nome, e-mail, telefone, senha, dados de nascimento, foto, favoritos, saldo de minutos, histórico de consultas, mensagens e chamados de suporte.',
          'O saldo de minutos se perde com a conta. Se tiver direito a reembolso, peça antes.',
        ],
      },
      {
        title: 'O que a lei manda guardar',
        content: [
          'Os registros de pagamento ficam guardados pelo prazo fiscal, sem o seu nome, e-mail ou identificador.',
        ],
      },
      {
        title: 'Não consegue entrar na conta?',
        content: [
          'Abra um chamado na página Ajuda e Privacidade, categoria Privacidade e dados, usando o mesmo e-mail do cadastro. Confirmamos que a conta é sua e excluímos em até 15 dias.',
        ],
      },
    ],
  },
};
