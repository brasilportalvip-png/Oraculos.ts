import { BlogPost } from '../types';
import { getSafeBlogImage } from '../utils/blogImageUtils';
import { BLOG_PILLAR_POSTS } from './blogPillarPosts';

/**
 * Artigos da casa. O que se afirma sobre cartas, odùs, runas e São Cipriano segue o livro do Cérebro,
 * com palavras próprias. Saúde vem sempre com o aviso de procurar médico.
 */
export const CANONICAL_BLOG_POSTS: BlogPost[] = [
  {
    id: "casa-quem-foi-sao-cipriano",
    title: "Quem Foi São Cipriano: a História do Feiticeiro Que Virou Santo",
    slug: "quem-foi-sao-cipriano",
    summary: "A vida de São Cipriano de Antioquia: o feiticeiro que estudou magia na Babilônia, não venceu a fé de Justina, queimou os seus livros e morreu mártir.",
    content: `
**Quem foi São Cipriano?** A tradição conta a vida de um homem que esteve dos dois lados: primeiro o maior feiticeiro do seu tempo, depois um santo cristão que morreu pela fé. É essa virada que faz dele, até hoje, um dos nomes mais procurados por quem estuda magia, oração e cartas.

## O menino entregue aos deuses

Cipriano nasceu em Antioquia, entre a Síria e a Arábia, numa família rica e pagã. Os pais perceberam cedo o talento do filho e o destinaram ao serviço dos deuses. Ele aprendeu os ritos, os sacrifícios e os mistérios do seu povo. Aos trinta anos viajou à Babilônia para estudar a astrologia e os segredos dos caldeus, e voltou dono de uma fama que corria longe.

## Justina, a moça que a magia não venceu

Em Antioquia vivia Justina, jovem cristã. Um rapaz chamado Aglaide se apaixonou por ela, foi recusado e procurou Cipriano para conseguir pela feitiçaria o que não conseguiu pelo coração. O feiticeiro usou tudo o que sabia. Nada deu certo: Justina rezava, fazia o sinal da cruz e os espíritos fugiam.

Foi essa derrota que mudou a vida dele. Se existia uma força contra a qual toda a sua arte não valia nada, pensou, era a essa força que ele devia servir. A história guarda também uma lição que continua atual: **nenhuma magia vence a vontade de outra pessoa**.

## A conversão e os livros queimados

Cipriano procurou Eusébio, antigo colega de estudos e cristão. Queimou os livros de magia diante de todos, deu os bens aos pobres e pediu o batismo. Como penitência, quis o trabalho mais humilde da igreja: varrer o chão.

## O martírio e o dia de São Cipriano

Na perseguição do imperador Diocleciano, Cipriano e Justina foram presos, torturados e mortos. A tradição marca a data de **26 de setembro**, lembrada até hoje como o dia de São Cipriano.

Os historiadores fazem uma observação importante: a lenda do feiticeiro de Antioquia costuma se misturar com a figura de **São Cipriano de Cartago**, bispo do século III, que foi outra pessoa.

## De onde veio o Livro de São Cipriano

O santo queimou os seus livros, mas o nome dele ficou ligado à magia popular. Em Portugal e no Brasil circularam muitas edições do **Livro de São Cipriano**, com orações, esconjuros, histórias de tesouros encantados, sonhos e maneiras de deitar as cartas. A versão conhecida no Brasil como *Capa Preta* é parente dessas edições portuguesas.

## São Cipriano hoje

Quem procura São Cipriano costuma buscar três coisas:

- **Proteção**, com a [Oração de São Cipriano](/blog/oracao-de-sao-cipriano), feita para desligar o mal que foi ligado;
- **Respostas**, com as [cartas de São Cipriano](/blog/cartas-de-sao-cipriano-significado), um jogo de quarenta cartas;
- **Exemplo**, porque a vida dele mostra que ninguém está preso ao que já fez.

## Perguntas frequentes

**São Cipriano é santo da Igreja Católica?** Cipriano e Justina foram celebrados durante séculos em 26 de setembro. A figura dele vive sobretudo na devoção popular.

**São Cipriano faz mal?** Não. A história é justamente a de quem deixou de fazer o mal. A oração dele pede para desfazer, desligar e libertar.

**Como consultar São Cipriano?** Pelas cartas. Veja [como funciona o oráculo de São Cipriano](/oraculos/sao-cipriano).
`,
    category: "saocipriano",
    author: "Bruxo Cipriano",
    date: '',
    publishedAt: "2026-12-25T09:00:00.000-03:00",
    updatedAt: "2026-12-25T09:00:00.000-03:00",
    readTime: '3 min',
    coverImage: "/blog/quem-foi-sao-cipriano.jpg",
    altText: "São Cipriano encapuzado diante da cruz, do livro e das velas vermelhas",
    tags: ["São Cipriano", "História", "Livro de São Cipriano", "Santa Justina"],
    views: 0,
    status: 'published',
    focusKeyword: "quem foi são cipriano",
    relatedKeywords: ["história de são cipriano", "são cipriano e justina", "livro de são cipriano", "dia de são cipriano"],
    seoTitle: "Quem Foi São Cipriano: o Feiticeiro Que Virou Santo",
    seoDescription: "Quem foi São Cipriano? Conheça a história do feiticeiro de Antioquia, o encontro com Justina, a conversão, o martírio e a origem do Livro de São Cipriano.",
    canonicalUrl: "https://oraculos-ts.vercel.app/blog/quem-foi-sao-cipriano",
  },
  {
    id: "casa-cartas-de-sao-cipriano-significado",
    title: "Cartas de São Cipriano: Significado das 40 Cartas e Como Se Lê",
    slug: "cartas-de-sao-cipriano-significado",
    summary: "O significado das cartas de São Cipriano, naipe por naipe, as figuras, as combinações de aviso e a maneira de ler as quarenta cartas formando frases.",
    content: `
As **cartas de São Cipriano** são um dos jogos mais antigos da tradição portuguesa. Usam o baralho comum sem os oitos, os noves e os dez: **quarenta cartas**, cada uma com um dizer curto. Quem lê não interpreta carta por carta, como no tarot. Lê em sequência, formando uma frase.

## Significado das cartas, naipe por naipe

| Carta | Ouros | Espadas | Copas | Paus |
|---|---|---|---|---|
| Ás | uma prenda | afirma | festa | por noite |
| Dois | brevemente | cortando | uma carta | caminhos vagarosos |
| Três | com alegria | más palavras | boas palavras | caminhos breves |
| Quatro | igreja | na cama | pela porta da rua | nesta casa |
| Cinco | novidade | doença | lágrimas | com cinco sentidos |
| Seis | dinheiros pequenos | desvio | por caminhos | ciúmes |
| Sete | dinheiros grandes | paixão d'alma | comidas e bebidas | com muito gosto |

## As figuras: quem são as pessoas da mesa

- **Dama de Ouros:** a mulher que consulta.
- **Rei de Ouros:** o homem por quem ela pergunta. Se quem consulta é homem, ele é o Rei de Ouros e a amada é a Dama de Ouros.
- **Valete de Ouros:** o pensamento desse homem.
- **Dama de Espadas:** mulher de má língua.
- **Rei e Valete de Espadas:** homem da justiça, como advogado ou juiz, e o pensamento dele.
- **As outras figuras:** as demais pessoas que entram na história. O valete é sempre o pensamento do rei do mesmo naipe.

## Como se lê: a frase da mesa

As cartas são baralhadas, partidas em cruz e lidas na ordem em que caem. Suponha esta sequência: Rei de Ouros, Três de Paus, Dois de Copas, Três de Ouros. A frase sai quase pronta: *este homem, por caminhos breves, manda uma carta com alegria*.

A graça e a dificuldade do jogo estão aí. Uma carta sozinha diz pouco; é a vizinha que dá o rumo.

## As combinações que pedem atenção

A tradição registra alguns pares especiais:

- **Quatro de Ouros com Dois de Copas:** sinal de casamento ou de alegria próxima.
- **Quatro de Ouros com Quatro ou Cinco de Espadas:** aviso pesado, ligado a doença e morte.

Aviso não é sentença. Uma carta séria pede cuidado, oração e, quando o assunto é saúde, médico. O livro antigo é claro num ponto: a boa cartomante não torce a leitura para agradar.

## A outra maneira: a cartomancia cruzada

Existe um segundo sistema atribuído ao santo, a **cartomancia cruzada**, com outros significados: o Dois de Ouros é matrimônio, o Dois de Copas é reconciliação, o Cinco de Copas é ciúmes, o Cinco de Espadas é enredo, o Seis de Copas é demora. É o jogo preferido para perguntas de amor. Os dois sistemas não se misturam na mesma mesa.

## Perguntas frequentes

**Posso jogar para mim mesmo?** Pode, com calma e uma pergunta de cada vez. Repetir a mesma pergunta até sair o que se quer só embaralha o recado.

**Serve o baralho comum?** Sim, retirando as cartas de oito, nove e dez e os curingas.

**Onde faço uma consulta?** Veja o [oráculo das cartas de São Cipriano](/oraculos/sao-cipriano) e conheça antes [a história do santo](/blog/quem-foi-sao-cipriano).
`,
    category: "saocipriano",
    author: "Bruxo Cipriano",
    date: '',
    publishedAt: "2026-12-25T09:30:00.000-03:00",
    updatedAt: "2026-12-25T09:30:00.000-03:00",
    readTime: '3 min',
    coverImage: "/blog/cartas-de-sao-cipriano-significado.jpg",
    altText: "Quatro cartas do baralho em cruz sobre a mesa de São Cipriano",
    tags: ["Cartas de São Cipriano", "Cartomancia", "Baralho", "Significado das Cartas"],
    views: 0,
    status: 'published',
    focusKeyword: "cartas de são cipriano",
    relatedKeywords: ["significado das cartas de são cipriano", "cartomancia de são cipriano", "como deitar as cartas", "baralho de 40 cartas"],
    seoTitle: "Cartas de São Cipriano: Significado das 40 Cartas",
    seoDescription: "Cartas de São Cipriano: o significado das 40 cartas por naipe, as figuras, os sinais de aviso e como ler a mesa em frases, do jeito antigo. Veja o guia.",
    canonicalUrl: "https://oraculos-ts.vercel.app/blog/cartas-de-sao-cipriano-significado",
  },
  {
    id: "casa-oracao-de-sao-cipriano",
    title: "Oração de São Cipriano: Para Que Serve e Como Rezar",
    slug: "oracao-de-sao-cipriano",
    summary: "Para que serve a oração de São Cipriano, o que ela pede, a hora de rezar, os cuidados e a diferença entre a oração de desligar e as rezas de amarração.",
    content: `
A **oração de São Cipriano** é uma das rezas mais procuradas do Brasil, e também uma das mais confundidas. Muita gente chega até ela querendo prender alguém. A oração tradicional faz o contrário: **desliga**.

## Para que serve a oração de São Cipriano

Na tradição, ela é rezada para:

- desfazer feitiço, inveja e mau-olhado;
- pedir proteção para uma pessoa ou uma casa;
- afastar perturbação espiritual;
- pedir perdão e recomeçar.

O centro da reza é uma frase que se repete: *"eu, Cipriano, servo de Deus, desligo tudo quanto tenho ligado"*. É a voz do antigo feiticeiro desfazendo a própria obra. Quem reza por si ou por outra pessoa diz o seu nome no lugar do nome do santo.

## Como rezar

1. **Escolha um lugar quieto** e, se for do seu costume, acenda uma vela com segurança, longe de cortinas.
2. **Comece pelo arrependimento.** A oração antiga vem depois de um ato de contrição: primeiro a pessoa olha para si.
3. **Diga com clareza o que quer desligar:** inveja, medo, demanda, briga dentro de casa.
4. **Agradeça** e siga a vida com atitude coerente com o que pediu.

## Qual é a melhor hora

A tradição fala das **horas abertas**: meio-dia, o fim da tarde e meia-noite. São as horas em que se rezava pedindo guarda ao anjo e proteção para a casa. Se nenhuma couber na sua rotina, reze na hora em que puder estar inteiro na oração.

## E as orações de São Cipriano para amarração?

Circulam na internet rezas curtas com o nome do santo que prometem trazer a pessoa amada em poucos dias. Elas não combinam com a história dele. Cipriano se converteu exatamente porque descobriu que a sua magia não podia obrigar Justina a amar ninguém. Para questões de amor, vale mais entender o que está acontecendo do que tentar prender: é o que mostram as [cartas de São Cipriano](/blog/cartas-de-sao-cipriano-significado).

## Quando a reza não basta

O próprio livro antigo avisa que nem toda doença é feitiço. Febre, desmaio, convulsão, tristeza que não passa e pensamento de morte pedem cuidado médico primeiro; a oração acompanha, nunca substitui. Se você estiver em sofrimento, o CVV atende de graça, a qualquer hora, pelo número **188**.

## Perguntas frequentes

**Quantos dias devo rezar?** Não há número obrigatório. Muitas pessoas rezam por sete ou nove dias seguidos, como novena.

**Preciso ser católico?** Não. A devoção a São Cipriano atravessa o catolicismo popular, a Umbanda e a Quimbanda.

**Como saber se há mesmo algo contra mim?** Uma leitura ajuda a separar demanda de cansaço, medo e coincidência. Conheça o [oráculo de São Cipriano](/oraculos/sao-cipriano) e o [jogo de búzios](/oraculos/buzios).
`,
    category: "saocipriano",
    author: "Bruxo Cipriano",
    date: '',
    publishedAt: "2026-12-25T10:00:00.000-03:00",
    updatedAt: "2026-12-25T10:00:00.000-03:00",
    readTime: '3 min',
    coverImage: "/blog/oracao-de-sao-cipriano.jpg",
    altText: "Vela vermelha acesa ao lado da cruz e do livro aberto de São Cipriano",
    tags: ["Oração de São Cipriano", "Proteção", "Reza", "Quebra de Feitiço"],
    views: 0,
    status: 'published',
    focusKeyword: "oração de são cipriano",
    relatedKeywords: ["oração de são cipriano para desfazer feitiço", "reza de são cipriano", "oração de são cipriano original", "são cipriano proteção"],
    seoTitle: "Oração de São Cipriano: Para Que Serve e Como Rezar",
    seoDescription: "Oração de São Cipriano: para que serve, o que ela pede, como rezar com respeito e por que a oração original desfaz e protege em vez de amarrar alguém.",
    canonicalUrl: "https://oraculos-ts.vercel.app/blog/oracao-de-sao-cipriano",
  },
  {
    id: "casa-significado-dos-odus-jogo-de-buzios",
    title: "Os 16 Odùs do Jogo de Búzios: Nomes, Orixás e Significado",
    slug: "significado-dos-odus-jogo-de-buzios",
    summary: "Lista dos 16 odùs do merindilogun, de Okanran a Aláfia: quantos búzios abertos, quais orixás respondem e do que cada caída fala.",
    content: `
Os **odus do jogo de búzios** são os dezesseis caminhos que podem aparecer quando as conchas caem. Conta-se quantos búzios ficaram abertos, e esse número dá o nome do odù. O jogo se chama *merindilogun*, "dezesseis" em iorubá.

## Lista dos 16 odus e seus orixás

| Abertos | Odù | Quem costuma responder | Do que fala |
|---|---|---|---|
| 1 | Okanran | Exu | começo, choque, palavra que corre |
| 2 | Ejiokô | Ibeji, Ogum, Oxóssi | parceria, irmãos, dúvida entre dois caminhos |
| 3 | Etaogundá | Ogum | trabalho duro, corte, conquista pela luta |
| 4 | Irossun | Iemanjá, Oxóssi, Xangô | segredo, visão, ancestrais |
| 5 | Oxé | Oxum | amor, encanto, fertilidade, dinheiro |
| 6 | Obará | Xangô, Oxóssi, Logunedé | fartura, palavra, promessa |
| 7 | Odi | Exu, Omolu, Iemanjá, Ogum | o que está fechado, queda e volta por cima |
| 8 | Ejionilé | Oxaguiã | cabeça, liderança, disputa de comando |
| 9 | Ossá | Iansã, Iemanjá | vento, mudança brusca, amizades falsas |
| 10 | Ofun | Oxalufã | paz, origem, tempo, paciência |
| 11 | Owarin | Exu, Iansã, Oxóssi | imprevisto, agitação, ingratidão |
| 12 | Ejilaxeborá | Xangô | justiça, fogo, papéis e causas |
| 13 | Ejiologbon | Nanã, Omolu | os mais velhos, doença e cura |
| 14 | Iká | Oxumarê, Ewá | riqueza que circula, transformação |
| 15 | Obeogundá | Ogum, Ewá, Obá | decisão, corte que liberta |
| 16 | Aláfia | Orunmilá, Oxalá | paz completa, o grande sim |

Os orixás e os sentidos variam entre as nações: Ketu, Jeje, Angola e Efon têm as suas diferenças. Nenhuma casa está errada por jogar como aprendeu.

## Ire e osogbo: os dois lados de cada caminho

Todo odù tem o seu lado bom, chamado **ire**, e o seu lado difícil, chamado **osogbo**. O mesmo Oxé que promete amor e dinheiro pode avisar de feitiço e de traição. Por isso não existe "odù ruim": existe recado, e o ebó é o caminho que a tradição ensina para cuidar dele.

## O que acontece quando o odù se repete

O primeiro odù é o principal, aquele que fala pela pessoa. O segundo completa. Se o mesmo aparece de novo, o recado está sendo reforçado.

## E se todos os búzios caírem fechados?

É a caída chamada *opirá*. O jogo não responde: é sinal de que há algo errado, que pede limpeza ou ebó antes de jogar de novo.

## Perguntas frequentes

**Búzios e Ifá são a mesma coisa?** São da mesma família, mas têm instrumentos diferentes. Ifá é jogado pelo babalaô com o opelê ou os ikins e tem 256 odùs. Veja o [oráculo de Ifá](/oraculos/ifa).

**O odù mostra meu orixá de cabeça?** Uma caída só não basta. Leia [como descobrir meu orixá](/blog/como-descobrir-meu-orixa).

**Como faço uma consulta?** Veja [como funciona o jogo de búzios](/oraculos/buzios).
`,
    category: "buzios",
    author: "Mãe Serena de Oya",
    date: '',
    publishedAt: "2026-12-25T10:30:00.000-03:00",
    updatedAt: "2026-12-25T10:30:00.000-03:00",
    readTime: '3 min',
    coverImage: "/blog/significado-dos-odus-jogo-de-buzios.jpg",
    altText: "Dezesseis búzios abertos e fechados sobre a peneira do jogo",
    tags: ["Odus", "Jogo de Búzios", "Orixás", "Merindilogun"],
    views: 0,
    status: 'published',
    focusKeyword: "odus do jogo de búzios",
    relatedKeywords: ["significado dos odus", "16 odus", "merindilogun", "orixás dos odus", "quantos búzios abertos"],
    seoTitle: "16 Odus do Jogo de Búzios: Orixás e Significado",
    seoDescription: "Odus do jogo de búzios: a lista dos 16, quantos búzios abertos em cada um, os orixás que respondem e o que cada caída fala de amor, dinheiro e caminho.",
    canonicalUrl: "https://oraculos-ts.vercel.app/blog/significado-dos-odus-jogo-de-buzios",
  },
  {
    id: "casa-significado-das-runas",
    title: "Significado das Runas: as 24 Runas do Futhark Antigo",
    slug: "significado-das-runas",
    summary: "O significado das 24 runas nórdicas, a tradução verdadeira de cada nome, quais podem sair invertidas e as tiragens mais usadas.",
    content: `
O **significado das runas** começa pelo nome de cada uma. As runas são letras: formavam o alfabeto dos antigos povos germânicos, chamado *futhark* pelas seis primeiras. O jogo de hoje usa as 24 runas do Futhark Antigo, divididas em três famílias de oito.

## Primeira família: a de Freyr

| Runa | Nome | Tradução | Sentido na leitura |
|---|---|---|---|
| ᚠ | Fehu | gado, riqueza | dinheiro, bens, generosidade |
| ᚢ | Uruz | auroque, o boi selvagem | força, saúde, coragem |
| ᚦ | Thurisaz | gigante, espinho | defesa, conflito, pausa antes de agir |
| ᚨ | Ansuz | um deus | palavra, conselho, mensagem |
| ᚱ | Raidho | cavalgada | viagem, caminho, ritmo certo |
| ᚲ | Kenaz | tocha | luz, conhecimento, criação |
| ᚷ | Gebo | presente | troca, parceria, casamento |
| ᚹ | Wunjo | alegria | harmonia, sucesso, bem-estar |

## Segunda família: a de Hagal

| Runa | Nome | Tradução | Sentido na leitura |
|---|---|---|---|
| ᚺ | Hagalaz | granizo | ruptura que limpa |
| ᚾ | Naudiz | necessidade | falta, paciência, aprendizado |
| ᛁ | Isa | gelo | espera, paralisação |
| ᛃ | Jera | colheita | recompensa no tempo certo |
| ᛇ | Eihwaz | teixo | resistência, proteção |
| ᛈ | Perthro | sentido incerto | destino, sorte, o que está oculto |
| ᛉ | Algiz | alce | guarda, defesa espiritual |
| ᛊ | Sowilo | sol | vitória, energia, clareza |

## Terceira família: a de Tyr

| Runa | Nome | Tradução | Sentido na leitura |
|---|---|---|---|
| ᛏ | Tiwaz | o deus Tyr | justiça, honra, coragem |
| ᛒ | Berkano | bétula | nascimento, recomeço |
| ᛖ | Ehwaz | cavalo | confiança, progresso a dois |
| ᛗ | Mannaz | ser humano | a pessoa, a ajuda dos outros |
| ᛚ | Laguz | água | emoção, intuição |
| ᛜ | Ingwaz | o deus Ing | fim de ciclo, gestação |
| ᛞ | Dagaz | dia | despertar, mudança para melhor |
| ᛟ | Othala | herança | família, terra, raízes |

## Runas invertidas

Muitos leitores dão sentido contrário à runa que cai de cabeça para baixo. Nove delas são simétricas e **não se invertem**: Gebo, Hagalaz, Naudiz, Isa, Jera, Eihwaz, Sowilo, Ingwaz e Dagaz. A leitura invertida é costume moderno; as fontes antigas não falam dela.

## Existe runa em branco?

A chamada "runa de Odin", sem nenhum sinal, foi criada em 1982. Ela não aparece em nenhuma tradição antiga, e muitos praticantes não a usam.

## Tiragens para começar

- **Uma runa:** conselho do dia.
- **Três runas:** a situação, o caminho e o resultado. É a mais próxima do que o romano Tácito descreveu.
- **Cinco runas em cruz:** o centro mostra a questão; em volta ficam a raiz, o rumo, o obstáculo e a ajuda.

Não se pergunta a mesma coisa duas vezes seguidas.

## Perguntas frequentes

**De que material são as runas?** As tradicionais são de madeira, osso ou pedra. O antigo costume era pintá-las de vermelho.

**Onde faço uma leitura?** Conheça o [oráculo das runas](/oraculos/runas).
`,
    category: "runas",
    author: "Sábio Liam Nordic",
    date: '',
    publishedAt: "2026-12-25T11:00:00.000-03:00",
    updatedAt: "2026-12-25T11:00:00.000-03:00",
    readTime: '3 min',
    coverImage: "/blog/significado-das-runas.jpg",
    altText: "Pedras com runas nórdicas entalhadas sobre pano escuro",
    tags: ["Runas", "Futhark", "Tradição Nórdica", "Oráculos"],
    views: 0,
    status: 'published',
    focusKeyword: "significado das runas",
    relatedKeywords: ["runas nórdicas", "24 runas", "runas invertidas", "futhark antigo", "como jogar runas"],
    seoTitle: "Significado das Runas: as 24 Runas do Futhark Antigo",
    seoDescription: "Significado das runas: a lista completa das 24 do Futhark Antigo, a tradução de cada nome, as runas que não se invertem e como fazer uma tiragem simples.",
    canonicalUrl: "https://oraculos-ts.vercel.app/blog/significado-das-runas",
  },
  {
    id: "casa-portal-do-tarot-2026",
    title: "Consulta de Tarot Online: Como Funciona e Como Fazer a Pergunta Certa",
    slug: "portal-do-tarot-2026",
    summary: "O que esperar de uma consulta de tarot online: as 78 cartas, as tiragens mais usadas, como formular a pergunta e o que o tarot não faz.",
    content: `
Uma **consulta de tarot online** funciona como a presencial: você traz uma pergunta, as cartas são embaralhadas e abertas na hora, e a leitura nasce da combinação entre o que saiu e a posição de cada carta. O que muda é o lugar: em vez da mesa de alguém, a tela do seu celular.

## As 78 cartas do tarot

O baralho completo tem dois grupos:

- **22 Arcanos Maiores**, do Louco ao Mundo. Falam das grandes viradas da vida.
- **56 Arcanos Menores**, em quatro naipes. **Copas** trata de sentimentos, **Ouros** de dinheiro e trabalho, **Espadas** de pensamento e conflito, **Paus** de ação e vontade.

Quando muitos Maiores aparecem juntos, o assunto é maior do que parece. Quando dominam os Menores, a solução costuma estar no dia a dia.

## As tiragens mais usadas

- **Uma carta:** conselho rápido para o dia.
- **Três cartas:** a raiz da questão, o que atua agora e o rumo.
- **Ferradura, com sete cartas:** boa para decisões com muitos lados.
- **Cruz Celta, com dez cartas:** a mais completa para um tema difícil.

## Como fazer a pergunta certa

1. **Uma coisa de cada vez.** "Devo aceitar a proposta da empresa?" rende mais do que "como fica minha vida?".
2. **Coloque um prazo.** "Até o fim do mês" dá contorno à leitura.
3. **Pergunte pelo que você pode fazer.** O tarot conversa melhor com quem está disposto a agir.
4. **Não repita a pergunta por ansiedade.** Se a resposta incomodou, espere a poeira baixar antes de voltar ao assunto.

## O que o tarot não faz

O tarot mostra tendências, obstáculos e conselhos. Não dá diagnóstico, não substitui médico, advogado ou psicólogo e não decide por ninguém. Cartas assustadoras, como A Morte e A Torre, quase sempre falam de fim de ciclo e de estrutura que precisa cair, não de tragédia marcada.

## Antes de começar a sua consulta

Tenha à mão o seu nome completo de nascimento e a sua data de nascimento. Se a pergunta envolver outra pessoa, os dados dela também ajudam. Depois escolha um momento tranquilo e escreva a pergunta com as suas palavras.

## Perguntas frequentes

**Tarot e baralho cigano são iguais?** Não. Veja as diferenças em [baralho cigano ou tarot](/blog/baralho-cigano-vs-tarot).

**Dá para receber só um sim ou não?** Dá. Explicamos em [tarot sim ou não](/blog/tarot-sim-ou-nao).

**Onde faço a consulta?** Conheça o [oráculo do tarot](/oraculos/tarot).
`,
    category: "tarot",
    author: "Helena da Luz",
    date: '',
    publishedAt: "2026-09-05T08:00:00.000Z",
    updatedAt: "2026-12-25T09:00:00.000-03:00",
    readTime: '3 min',
    coverImage: "/blog/portal-do-tarot-2026.jpg",
    altText: "Três arcanos do tarot abertos sobre a mesa à luz de velas",
    tags: ["Tarot Online", "Arcanos Maiores", "Consulta de Tarot", "Tiragens"],
    views: 0,
    status: 'published',
    focusKeyword: "consulta de tarot online",
    relatedKeywords: ["tarot online", "tiragem de tarot", "arcanos maiores", "como perguntar ao tarot"],
    seoTitle: "Consulta de Tarot Online: Como Funciona e o Que Perguntar",
    seoDescription: "Consulta de tarot online: entenda as 78 cartas, as tiragens mais usadas, como fazer a pergunta certa e o que esperar da leitura antes de começar a sua.",
    canonicalUrl: "https://oraculos-ts.vercel.app/blog/portal-do-tarot-2026",
  },
  {
    id: "casa-baralho-cigano-vs-tarot",
    title: "Baralho Cigano ou Tarot: Diferenças e Qual Escolher",
    slug: "baralho-cigano-vs-tarot",
    summary: "A diferença entre baralho cigano e tarot: número de cartas, origem, jeito de ler e para que tipo de pergunta cada um responde melhor.",
    content: `
**Baralho cigano ou tarot?** A dúvida é comum, e a resposta depende mais da pergunta do que da pessoa. Os dois são oráculos de cartas, mas nasceram em lugares diferentes e conversam de jeitos diferentes.

## A diferença em um quadro

| | Baralho Cigano | Tarot |
|---|---|---|
| Cartas | 36 | 78 |
| Origem | Alemanha, por volta de 1799 | norte da Itália, século XV |
| Imagens | objetos do dia a dia: casa, chave, navio | figuras e cenas, como o Mago e a Torre |
| Leitura | cartas em conjunto, formando frases | cada carta na sua posição |
| Melhor para | fatos, prazos, gente em volta | motivos, escolhas, amadurecimento |

## O baralho cigano fala por vizinhança

No baralho cigano, também chamado de **Petit Lenormand**, a carta sozinha é uma palavra. O sentido vem da vizinha. **O Coração** ao lado do **Anel** aponta compromisso; ao lado da **Cobra**, pede atenção a uma terceira pessoa. **A Carta** perto dos **Ratos** pode ser notícia que se perde no caminho.

É por isso que ele responde tão bem a perguntas práticas: quem está por trás de uma situação, se a resposta demora, o que chega primeiro.

Apesar do nome, o baralho não foi criado pelos ciganos. Ele nasceu como jogo de mesa na Alemanha e ganhou, no Brasil, a força e o jeito das ciganas que o adotaram. Conheça o [significado das 36 cartas](/blog/significado-das-cartas-do-baralho-cigano).

## O tarot olha por dentro

O tarot trabalha com camadas. **O Eremita** não diz apenas que você está só: pergunta o que essa solidão está ensinando. **O Enforcado** mostra que a pausa tem um motivo. Quem está diante de uma escolha grande, ou repetindo a mesma história, costuma sair do tarot com mais clareza sobre si.

## Qual escolher para a sua pergunta

- "Ele vai me procurar esta semana?" → **baralho cigano**.
- "Por que meus relacionamentos terminam do mesmo jeito?" → **tarot**.
- "A proposta de trabalho é confiável?" → **baralho cigano**.
- "É hora de mudar de profissão?" → **tarot**.

Se a dúvida tem os dois lados, comece pelo baralho cigano para entender o que está acontecendo e depois leve ao tarot o que fazer com isso.

## Perguntas frequentes

**Um é mais forte que o outro?** Não. Quem dá força à leitura é a pergunta bem feita e o respeito pelo que saiu.

**Posso usar os dois na mesma consulta?** Pode, desde que cada um responda à sua parte. Misturar os significados confunde.

**Por onde começo?** Veja o [oráculo do baralho cigano](/oraculos/baralho-cigano) e o [oráculo do tarot](/oraculos/tarot).
`,
    category: "cigano",
    author: "Mística Vânia",
    date: '',
    publishedAt: "2026-09-04T09:30:00.000Z",
    updatedAt: "2026-12-25T09:00:00.000-03:00",
    readTime: '3 min',
    coverImage: "/blog/baralho-cigano-vs-tarot.jpg",
    altText: "Cartas do baralho cigano ao lado de cartas de tarot",
    tags: ["Baralho Cigano", "Tarot", "Lenormand", "Cartomancia"],
    views: 0,
    status: 'published',
    focusKeyword: "baralho cigano ou tarot",
    relatedKeywords: ["diferença entre tarot e baralho cigano", "petit lenormand", "baralho cigano 36 cartas", "qual oráculo escolher"],
    seoTitle: "Baralho Cigano ou Tarot: Diferenças e Qual Escolher",
    seoDescription: "Baralho cigano ou tarot? Veja a diferença entre as 36 cartas do Lenormand e as 78 do tarot, a origem de cada um e qual responde melhor à sua pergunta.",
    canonicalUrl: "https://oraculos-ts.vercel.app/blog/baralho-cigano-vs-tarot",
  },
  {
    id: "casa-mesa-radionica-quantica",
    title: "Mesa Radiônica: O Que É, Como Funciona e Para Que Serve",
    slug: "mesa-radionica-quantica",
    summary: "O que é a mesa radiônica, a relação com a radiestesia e o pêndulo, o que se observa numa leitura e os limites dessa prática.",
    content: `
A **mesa radiônica** é um conjunto de gráficos usado com um pêndulo para observar como anda a energia de uma pessoa, de uma casa ou de uma situação. Ela nasceu de uma arte mais antiga, a **radiestesia**, conhecida desde os tempos em que se procurava água com uma vareta de aveleira.

## Radiestesia, pêndulo e mesa: qual a diferença

- **Radiestesia** é a arte de perceber o que está escondido pela reação de um instrumento na mão.
- **Pêndulo** é o instrumento mais comum: um peso de cristal, metal ou madeira preso a um fio curto.
- **Mesa radiônica** é o painel de gráficos sobre o qual o pêndulo responde.

O nome "quântica", que virou moda, é propaganda. A mesa radiônica é uma prática espiritual, não um exame nem uma teoria da física.

## O que se observa em uma leitura

Na leitura da casa são sete campos: **emocional, mental, material, relacional, espiritual, de proteção e de vitalidade**. Cada um mostra onde há força, onde há desgaste e o que está pedindo cuidado primeiro.

A tradição liga essa observação aos sete **chakras**, os centros de energia que vão da base da coluna ao alto da cabeça.

## Como se usa o pêndulo

1. Sente-se, respire e acalme a cabeça. Não se consulta com raiva, medo ou pressa.
2. Segure o fio entre o polegar e o indicador, com o cotovelo apoiado.
3. Combine as respostas antes: um giro para o sim, outro para o não.
4. Faça uma pergunta de cada vez e espere o movimento nascer sozinho.

O maior erro é entrar com a resposta desejada na cabeça. O pêndulo acompanha a mão, e a mão acompanha a vontade.

## Como se preparar

- Escolha **um assunto** para a leitura.
- Beba água e desligue as notificações.
- Anote o que aparecer. O valor está em comparar com o que você sente e faz nos dias seguintes.

## Os limites da mesa radiônica

Ela não cura doença, não mede nada em laboratório e não substitui tratamento. Pode ajudar a enxergar com calma onde está o peso, e essa clareza já é muita coisa. Dor, insônia persistente e tristeza que não passa pedem profissional de saúde.

## Perguntas frequentes

**Funciona à distância?** Na tradição, sim: usa-se o nome completo e a data de nascimento da pessoa.

**De quanto em quanto tempo fazer?** Quando a situação mudar. Repetir toda semana sem mudar nada só repete a resposta.

**Onde faço?** Conheça a [mesa radiônica da casa](/oraculos/mesa-radionica). Se a sua busca é por limpeza, leia [limpeza espiritual](/blog/limpeza-espiritual-e-blindagem-aurica).
`,
    category: "mesaradionica",
    author: "Aura Celeste",
    date: '',
    publishedAt: "2026-09-03T11:00:00.000Z",
    updatedAt: "2026-12-25T09:00:00.000-03:00",
    readTime: '3 min',
    coverImage: "/blog/mesa-radionica-quantica.jpg",
    altText: "Pêndulo de cristal sobre um gráfico circular de radiestesia",
    tags: ["Mesa Radiônica", "Radiestesia", "Pêndulo", "Chakras"],
    views: 0,
    status: 'published',
    focusKeyword: "mesa radiônica",
    relatedKeywords: ["mesa radiônica como funciona", "radiestesia", "pêndulo radiestesia", "sete chakras", "mesa radiônica quântica"],
    seoTitle: "Mesa Radiônica: O Que É, Como Funciona e Para Que Serve",
    seoDescription: "Mesa radiônica: entenda o que é, a ligação com a radiestesia e o pêndulo, os sete campos observados na leitura, como se preparar e quais são os limites.",
    canonicalUrl: "https://oraculos-ts.vercel.app/blog/mesa-radionica-quantica",
  },
  {
    id: "casa-jogo-de-buzios-online-sagrado",
    title: "Jogo de Búzios Online: Como Funciona e o Que Ele Responde",
    slug: "jogo-de-buzios-online-sagrado",
    summary: "Como funciona o jogo de búzios, o que as dezesseis conchas mostram, a diferença para Ifá e como se preparar para uma consulta com respeito.",
    content: `
O **jogo de búzios online** segue o mesmo fundamento do jogo de terreiro: dezesseis conchas são lançadas, conta-se quantas caíram abertas, e esse número diz qual **odù** está falando. O odù é o caminho; por ele respondem os orixás.

## De onde vem o jogo de búzios

O nome iorubá é *merindilogun*, "dezesseis". Conta a tradição que foi **Oxum** quem recebeu o direito de jogar, e por isso o jogo é tão ligado a ela e às mães de santo. No Brasil ele cresceu dentro do Candomblé e hoje é respeitado também em muitas casas de Umbanda.

## O que os búzios respondem

- como está o caminho e o que o atrapalha;
- que orixá está respondendo naquele momento;
- se o recado vem no lado bom, o **ire**, ou no lado difícil, o **osogbo**;
- que cuidado a tradição ensina: um ebó, um resguardo, uma mudança de atitude.

Veja a [lista dos 16 odus e o que cada um fala](/blog/significado-dos-odus-jogo-de-buzios).

## Búzios e Ifá não são a mesma coisa

| | Búzios | Ifá |
|---|---|---|
| Quem joga | mãe ou pai de santo | babalaô |
| Instrumento | dezesseis conchas | opelê ou ikins |
| Odùs | 16 principais | 256 |

São parentes próximos, e muitos odùs têm o mesmo nome nos dois. Conheça também o [oráculo de Ifá](/oraculos/ifa).

## Como se preparar

1. **Venha com calma.** Evite consultar no meio de uma briga ou depois de beber.
2. **Traga uma pergunta principal.** As outras aparecem no caminho.
3. **Diga a verdade.** Esconder o problema só atrasa o conselho.
4. **Ouça até o fim.** Um aviso sério vem sempre com o jeito de cuidar.

## O que pede terreiro

Há coisas que nenhuma consulta à distância resolve: iniciação, borí, feitura, assentamento e a confirmação do orixá de cabeça são feitos por sacerdote, em casa de axé. O jogo online orienta; o fundamento se faz com a mão de quem tem licença para isso.

## Como fazer uma boa pergunta aos búzios

O jogo responde melhor a uma situação de cada vez. Em vez de "como está a minha vida?", pergunte "o que está fechando o meu caminho no trabalho?". Se a pergunta envolve outra pessoa, tenha o nome completo dela em mãos. E, depois da resposta, pergunte o que fazer: o conselho é parte do jogo tanto quanto a previsão.

## Perguntas frequentes

**O jogo mostra meu orixá?** Pode dar sinais, mas a confirmação é do terreiro. Leia [como descobrir meu orixá](/blog/como-descobrir-meu-orixa).

**Aviso ruim quer dizer que vai acontecer?** Não. Aviso não é sentença: a tradição avisa para que dê tempo de cuidar.

**Como começo?** Veja [como funciona a consulta de búzios](/oraculos/buzios).
`,
    category: "buzios",
    author: "Mãe Serena de Oya",
    date: '',
    publishedAt: "2026-09-02T14:15:00.000Z",
    updatedAt: "2026-12-25T09:00:00.000-03:00",
    readTime: '3 min',
    coverImage: "/blog/jogo-de-buzios-online-sagrado.jpg",
    altText: "Búzios caídos sobre a peneira cercada de fios de contas",
    tags: ["Jogo de Búzios", "Orixás", "Odus", "Tradição Afro-brasileira"],
    views: 0,
    status: 'published',
    focusKeyword: "jogo de búzios online",
    relatedKeywords: ["jogo de búzios como funciona", "consulta de búzios", "merindilogun", "búzios e orixás"],
    seoTitle: "Jogo de Búzios Online: Como Funciona e o Que Responde",
    seoDescription: "Jogo de búzios online: como as 16 conchas falam pelos odus, o que perguntar, a diferença entre búzios e Ifá e como se preparar com respeito à tradição.",
    canonicalUrl: "https://oraculos-ts.vercel.app/blog/jogo-de-buzios-online-sagrado",
  },
  {
    id: "casa-tarot-do-amor-como-funciona",
    title: "Tarot do Amor: Cartas, Tiragens e Perguntas Que Funcionam",
    slug: "tarot-do-amor-como-funciona",
    summary: "Como funciona o tarot do amor, as cartas que mais falam de relacionamento, uma tiragem para o casal e as perguntas que trazem clareza.",
    content: `
O **tarot do amor** é o uso das 78 cartas para entender um vínculo: o que existe entre duas pessoas, o que atrapalha e para onde a história caminha. Ele não lê pensamento como quem abre um diário. Mostra a dinâmica do casal, e isso costuma ajudar mais.

## As cartas que mais falam de amor

**Sinais de afeto e encontro**

- **Os Enamorados:** escolha do coração, atração, decisão a dois.
- **Dois de Copas:** reciprocidade, encontro equilibrado.
- **Ás de Copas:** sentimento que nasce ou renasce.
- **Dez de Copas:** felicidade em família.
- **A Imperatriz:** carinho, fertilidade, cuidado.

**Sinais de atenção**

- **O Diabo:** desejo forte, com risco de apego e ciúme.
- **Três de Espadas:** mágoa que ainda dói.
- **Oito de Copas:** alguém se afastando por escolha.
- **A Torre:** ruptura de uma base que já estava frágil.

Nenhuma delas fecha a questão sozinha. O Diabo ao lado de Dois de Copas é paixão correspondida; ao lado do Cinco de Espadas, é disputa.

## Uma tiragem simples para o casal

1. Como eu estou nesta relação.
2. Como a outra pessoa está.
3. O que nos une.
4. O que nos separa.
5. O conselho.

Leia primeiro as cartas três e quatro. Elas explicam as outras.

## Perguntas que funcionam

- "O que eu preciso enxergar neste relacionamento?"
- "O que impede a nossa reaproximação?"
- "Vale a pena conversar agora ou esperar?"

E as que costumam confundir: perguntar a mesma coisa todos os dias, ou querer que a carta confirme uma suspeita sem conversar com a pessoa.

## Um cuidado importante

O tarot não acusa ninguém. Uma carta de segredo ou de engano pede atenção e conversa, não acusação. E se existe medo, ameaça ou violência dentro da relação, o primeiro passo não é a mesa de tarot: ligue **180**, a Central de Atendimento à Mulher, ou **190** em emergência.

## Quando não abrir o tarot do amor

Logo depois de uma briga, a pergunta sai do susto e a leitura fica turva: espere um dia. Também não vale abrir o jogo para vigiar alguém. O tarot mostra a relação e o que você pode fazer nela; o que é segredo do outro continua sendo dele.

## Perguntas frequentes

**Preciso dos dados da outra pessoa?** O nome completo e a data de nascimento ajudam, mas a leitura também pode ser feita só com os seus.

**O tarot diz se ele volta?** Explicamos com calma em [ele vai voltar?](/blog/ele-vai-voltar-tarot-do-amor).

**Onde faço a leitura?** Veja o [oráculo do tarot](/oraculos/tarot).
`,
    category: "tarot",
    author: "Helena da Luz",
    date: '',
    publishedAt: "2026-09-01T10:00:00.000Z",
    updatedAt: "2026-12-25T09:00:00.000-03:00",
    readTime: '3 min',
    coverImage: "/blog/tarot-do-amor-como-funciona.jpg",
    altText: "Cartas de copas do tarot com vela e pétalas de rosa vermelha",
    tags: ["Tarot do Amor", "Relacionamento", "Os Enamorados", "Naipe de Copas"],
    views: 0,
    status: 'published',
    focusKeyword: "tarot do amor",
    relatedKeywords: ["tarot do amor online", "cartas de amor no tarot", "tiragem para relacionamento", "o que ele sente por mim tarot"],
    seoTitle: "Tarot do Amor: Cartas, Tiragens e o Que Perguntar",
    seoDescription: "Tarot do amor: as cartas que falam de paixão, compromisso e fim, uma tiragem simples para o casal e as perguntas que trazem clareza ao relacionamento.",
    canonicalUrl: "https://oraculos-ts.vercel.app/blog/tarot-do-amor-como-funciona",
  },
  {
    id: "casa-limpeza-espiritual-e-blindagem-aurica",
    title: "Limpeza Espiritual: Sinais, Banho de Descarrego e Proteção da Casa",
    slug: "limpeza-espiritual-e-blindagem-aurica",
    summary: "O que é limpeza espiritual, os sinais que levam a procurar uma, como se faz um banho de descarrego com segurança e como cuidar da casa.",
    content: `
A **limpeza espiritual** é o cuidado de tirar o peso que se acumula na pessoa e na casa: inveja, briga, luto, ambiente carregado. Em quase todas as tradições ela começa pelo mesmo caminho: água, erva, fumaça e oração.

## Sinais que levam a procurar uma limpeza

- cansaço depois de estar com certas pessoas ou lugares;
- brigas seguidas dentro de casa, sem motivo claro;
- sono agitado e sensação de peso;
- tudo travando ao mesmo tempo.

Um aviso honesto: esses mesmos sinais aparecem em anemia, problema de tireoide, ansiedade e depressão. Se duram mais de duas semanas, **procure também um médico**. Uma coisa não impede a outra.

## Banho de descarrego: como se faz

O banho tradicional usa **alecrim, sálvia e arruda**, com um punhado de **sal grosso** medido pela mão de quem vai se banhar.

1. Macere as ervas com as mãos em cerca de dois litros de água limpa.
2. Deixe descansar por meia hora, com o pedido de limpeza e proteção.
3. Tome o seu banho de higiene normal.
4. Jogue o banho de ervas **do pescoço para baixo**, sem esfregar.
5. Devolva as ervas usadas à terra.

**Cuidados:** não use em pele ferida, irritada ou alérgica. Arruda não deve ser usada por **grávidas**, e o seu sumo com sol pode queimar a pele. Crianças pequenas não tomam esse banho. Nada disso se bebe.

Depois do descarrego, muita gente toma nos dias seguintes um banho calmo, de camomila e pétalas de rosa branca, para reequilibrar.

## Limpeza da casa

- **Comece pela faxina.** Tire o que está quebrado, abra as janelas, deixe entrar sol.
- **Defume dos fundos para a porta da rua**, com ervas secas em brasa, porta aberta e atenção ao fogo e a quem tem asma.
- **Termine com oração** na linha da sua fé.

## O que mantém a proteção

Banho nenhum segura uma casa onde continua a briga que trouxe o peso. Proteção é também limite: menos exposição, menos fofoca, mais descanso, conversa em dia. Quem tem devoção encontra força na [Oração de São Cipriano](/blog/oracao-de-sao-cipriano), que pede para desligar o mal.

## Perguntas frequentes

**Posso tomar banho de sal grosso toda semana?** Não é preciso. Ele tira o ruim e também o bom; o costume é usá-lo só quando há necessidade.

**Como sei se é demanda ou cansaço?** Uma leitura ajuda a separar. Veja o [jogo de búzios](/oraculos/buzios) e a [mesa radiônica](/oraculos/mesa-radionica).
`,
    category: "limpeza",
    author: "Aura Celeste",
    date: '',
    publishedAt: "2026-08-31T16:00:00.000Z",
    updatedAt: "2026-12-25T09:00:00.000-03:00",
    readTime: '3 min',
    coverImage: "/blog/limpeza-espiritual-e-blindagem-aurica.jpg",
    altText: "Ervas de arruda e alecrim com vela branca para banho de descarrego",
    tags: ["Limpeza Espiritual", "Banho de Descarrego", "Ervas", "Proteção"],
    views: 0,
    status: 'published',
    focusKeyword: "limpeza espiritual",
    relatedKeywords: ["banho de descarrego", "banho de sal grosso e arruda", "como tirar mau-olhado", "proteção espiritual da casa"],
    seoTitle: "Limpeza Espiritual: Sinais, Banho de Descarrego e Casa",
    seoDescription: "Limpeza espiritual: os sinais que pedem atenção, como preparar o banho de descarrego com ervas e sal grosso, a defumação da casa e os cuidados com a saúde.",
    canonicalUrl: "https://oraculos-ts.vercel.app/blog/limpeza-espiritual-e-blindagem-aurica",
  },
  {
    id: "casa-mapa-astral-e-transitos-2026",
    title: "Mapa Astral: Como Ler o Sol, a Lua e o Ascendente",
    slug: "mapa-astral-e-transitos-2026",
    summary: "O que é o mapa astral, o papel do Sol, da Lua e do Ascendente, as doze casas e por que a hora e a cidade de nascimento fazem diferença.",
    content: `
O **mapa astral** é o retrato do céu no instante em que você nasceu, visto do lugar em que você nasceu. Por isso duas pessoas do mesmo signo podem ser tão diferentes: o signo do Sol é só uma parte do desenho.

## O Sol, a Lua e o Ascendente

- **Sol:** quem você é, a vontade, a vitalidade. Depende da data.
- **Lua:** como você sente e o que acalma você. Muda de signo a cada dois dias e meio, então às vezes a hora decide.
- **Ascendente:** como você chega nos lugares e começa as coisas. Muda a cada duas horas, mais ou menos. Sem a **hora** e a **cidade** de nascimento, não dá para saber.

Quem lê só o Sol lê um terço da história.

## Os quatro elementos

| Elemento | Signos | Jeito |
|---|---|---|
| Fogo | Áries, Leão, Sagitário | ação, entusiasmo |
| Terra | Touro, Virgem, Capricórnio | construção, constância |
| Ar | Gêmeos, Libra, Aquário | ideias, conversa |
| Água | Câncer, Escorpião, Peixes | emoção, intuição |

## As doze casas

As casas mostram **em que área da vida** cada planeta trabalha. A primeira fala de você; a segunda, de dinheiro; a quarta, da família; a sétima, dos relacionamentos; a décima, da carreira. Vênus na sétima e Vênus na décima contam histórias bem diferentes, mesmo no mesmo signo.

## Os aspectos: planetas que conversam

Quando dois planetas formam certos ângulos, eles se ajudam ou se provocam. **Trígono** e **sextil** facilitam. **Quadratura** e **oposição** criam tensão, e é nessa tensão que muita gente encontra força para mudar.

## Como descobrir a sua hora de nascimento

Procure na **certidão de inteiro teor**, no registro da maternidade ou na caderneta de vacinação antiga. Se só souber "de manhã cedo", já ajuda, mas o Ascendente fica em aberto. Desconfie de quem crava um Ascendente sem perguntar a hora.

## E os trânsitos?

Trânsito é a posição dos planetas hoje comparada com o seu mapa. **Saturno** volta ao ponto de origem por volta dos 29 anos e cobra maturidade. **Júpiter** leva cerca de doze anos para dar a volta e abre períodos de crescimento.

## Perguntas frequentes

**Nasci no dia da virada do signo. Qual é o meu?** O Sol não muda de signo sempre no mesmo dia. O ano e a hora decidem.

**Horário de verão atrapalha?** Muda a conta. Um cálculo bem feito considera o horário que valia na sua cidade naquele dia.

**Onde faço a leitura?** Conheça o [oráculo da astrologia](/oraculos/astrologia) e, para somar o seu nome ao mapa, a [numerologia do nome](/blog/numerologia-do-nome-como-calcular).
`,
    category: "astrologia",
    author: "Mestre Gabriel Astros",
    date: '',
    publishedAt: "2026-08-30T13:20:00.000Z",
    updatedAt: "2026-12-25T09:00:00.000-03:00",
    readTime: '3 min',
    coverImage: "/blog/mapa-astral-e-transitos-2026.jpg",
    altText: "Roda do zodíaco com os doze signos em dourado sobre céu noturno",
    tags: ["Mapa Astral", "Astrologia", "Ascendente", "Signos"],
    views: 0,
    status: 'published',
    focusKeyword: "mapa astral",
    relatedKeywords: ["mapa astral online", "como ler mapa astral", "sol lua e ascendente", "casas astrológicas", "hora de nascimento"],
    seoTitle: "Mapa Astral: Como Ler o Sol, a Lua e o Ascendente",
    seoDescription: "Mapa astral: aprenda a ler o Sol, a Lua, o Ascendente e as doze casas, e entenda por que a hora e a cidade de nascimento mudam o resultado do seu mapa.",
    canonicalUrl: "https://oraculos-ts.vercel.app/blog/mapa-astral-e-transitos-2026",
  },
];

/**
 * Formata datas no padrão brasileiro DD/MM/YYYY.
 */
function formatDateBR(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

/**
 * Lista de artigos com as datas REAIS de publicação (o Google pune datas
 * falsas — antes o artigo mais recente aparecia como "hoje" todos os dias).
 * Ordem: mais recentes primeiro.
 */
export function getDailyBlogPosts(): BlogPost[] {
  return [...BLOG_PILLAR_POSTS, ...CANONICAL_BLOG_POSTS]
    .filter((post) => post.status !== 'draft')
    .map((post) => {
      const publicado = post.publishedAt ? new Date(post.publishedAt) : null;
      return {
        ...post,
        date: publicado && !Number.isNaN(publicado.getTime()) ? formatDateBR(publicado) : post.date,
        coverImage: getSafeBlogImage(post.coverImage, post.category),
      };
    })
    .sort((a, b) => Date.parse(b.publishedAt || '') - Date.parse(a.publishedAt || ''));
}
