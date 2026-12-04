export type Language = 'en' | 'pt';

export const translations = {
  en: {
    // Profile
    role: "Full Stack Dev",
    intro: "Hello, my name is Thiago Medeiros, I am a full-stack developer passionate about creating innovative and efficient web solutions. I leverage my broad knowledge of technologies and tools to transform ideas into practical, high-quality applications. My focus is on building intuitive, secure, and scalable digital experiences, always attentive to details and the best development practices.",
    downloadCv: "Download CV",
    contactMe: "Contact Me",

    // Work & Education
    workExperience: "Work Experience",
    job1Title: "Jaboatão dos Guararapes City Hall",
    job1Desc: "Project at the Department of Education: Assisting in Software Development and user support, system security, and providing support in the construction and maintenance of databases and networks.",
    job2Title: "Back-end Developer",
    job2Desc: "Software development project, creating a customer and employee management system using NestJS, React, Node.js, and MongoDB.",
    job3Title: "Freelance Full Stack Developer",
    job3Desc: "Custom systems for companies: online stores with an admin panel, ERP integration (Map-OS) and electronic invoice issuing (NFS-e, repair-return NF-e and MDF-e) straight to the tax authority. Clients: GranDiesel, Use Bro and Glaydstone Daniel Advocacia.",
    education: "Education",
    edu1Title: "Faculdade de Boa Viagem",
    edu1Desc: "This is the college where I am pursuing my Bachelor's in Computer Science, currently in my 7th semester, looking for new experiences.",
    present: "Present",
    edu2Title: "CS50 Harvard Programming Course",
    edu2Desc: "CS50 Harvard programming course, teaching me to program in Python, HTML, CSS, JavaScript, among others.",

    // Skills
    mySkills: "My Skills",
    codingSkills: "Coding Skills",
    frontend: "Front-End",
    backend: "Back-End",
    database: "Database",
    devopsAi: "DevOps, AI & Practices",
    skillLegendBase: "language or base",
    skillLegendUses: "frameworks & tools",
    skillAiOrchestration: "AI Orchestration",

    // Portfolio
    latestProject: "Projects",
    liveDemo: "Live Demo",
    techUsed: "Tech Used:",
    project1Desc: "Personal AI assistant with real-time voice integration. Capable of automating tasks on Windows, managing files, controlling peripherals, and browsing the web autonomously via voice commands.",
    sourceCode: "Source Code",
    backendCode: "Back-End Code",
    frontendCode: "Front-End Code",
    livePreview: "Live Preview",
    privateCode: "Private code (client project)",
    project2Desc: "I made this demo just to see how powerful CSS 3D is, and got carried away... I was also curious to see if CSS works for making games (spoiler alert: not really).",
    moreProjects: "More Projects",

    curiosityLabel: "Fun Fact: ",
    
    // Project - Jarvis
    jarvisName: "J.A.R.V.I.S AI Assistant",
    jarvisTag: "Featured",
    jarvisDesc: "A real-time voice assistant powered by Gemini Realtime and LiveKit. It remembers facts across sessions (Mem0) and performs tasks on the PC: browsing and clicking through websites, searching the web, opening projects and creating files.",
    jarvisCuriosity: "When you say goodbye, it saves a summary of the conversation and starts the next session remembering what you talked about. And if you say 'Radio Silence', it stops talking immediately.",
    
    // Project - GTA I
    gtaName: "GTA I CSS3D",
    gtaTag: "CSS3D Visual",
    gtaDesc: "A visual recreation of the classic GTA I using HTML and pure CSS3D to render the 3D perspective without using Canvas or WebGL.",
    gtaCuriosity: "It's an experiment to test the limits of CSS 3D rendering. It simulates depth and camera angles purely with DOM elements.",
    
    // Project - Pacman
    pacmanName: "Pacman JS",
    pacmanTag: "Game Dev",
    pacmanDesc: "A complete clone of the classic Pac-Man game, fully developed in JavaScript, HTML5 Canvas, and CSS.",
    pacmanCuriosity: "The ghosts find their way through the maze with a BFS search: they patrol the corners and chase Pac-Man when he gets close.",

    // Project - AlunoBD
    alunobdName: "CRUD Java AlunoBD",
    alunobdTag: "Back-End",
    alunobdDesc: "A simple Student CRUD system developed in native Java connected to a PostgreSQL database.",
    alunobdCuriosity: "It was an essential project to practically understand the connection between a desktop application made in Java and a relational database (PostgreSQL) using JDBC.",

    // Project - VagasIA
    vagasiaName: "VagasIA - AI Job Applier",
    vagasiaTag: "Automation & AI",
    vagasiaDesc: "An intelligent Python automation that uses Google Gemini Vision to read job posts from images, extracts data, generates personalized cover letters, and sends them via Gmail automatically.",
    vagasiaCuriosity: "It detects whether the job requires Portuguese, English or Spanish and writes the cover letter and attaches the correct resume accordingly.",

    // Project - Mapa Recife
    mapaRecifeName: "Mapa Comercial Recife",
    mapaRecifeTag: "Desktop App",
    mapaRecifeDesc: "A native Windows desktop application built with CustomTkinter and TkinterMapView to display an interactive map of Recife, loaded with real-time POI data from OpenStreetMap.",
    mapaRecifeCuriosity: "I built a smart caching system to store Overpass API results locally, allowing instantaneous loading for previously searched filters.",

    // Project - GranDiesel
    grandieselName: "GranDiesel - Parts Store & Invoicing",
    grandieselTag: "Main Project",
    grandieselDesc: "A complete system for a heavy-vehicle and pneumatic parts company: parts catalog with quotes via WhatsApp and email-code login, an admin panel (products, customers, orders, finance, employees), Map-OS ERP integration, and electronic invoices (NFS-e and NF-e model 55) issued directly to the tax authority with an A1 digital certificate, XML signing and a PDF DANFE. It issues the repair-return NF-e from the invoice the customer sent and the MDF-e (cargo manifest) for picking up and delivering the parts, with closing, cancellation, driver changes and a PDF DAMDFE. Invoices already carry the IBS and CBS codes from the Brazilian tax reform. Billing for the workshop: Asaas bank slips, a \"Bill\" button that issues the invoice and the slip in one step, an automatic email when the service order is ready and dashboard metrics (orders in progress, ready but not billed, average service time). The home page has an interactive 3D truck (three.js, modeled in Blender) that turns into a photo on phones and slow connections, plus local SEO with schema.org data, a sitemap and a share image.",
    grandieselCuriosity: "Repair-return invoices arrive by themselves: every 15 minutes the site downloads the notes issued against the company from the tax authority, and every generated XML is validated against the official XSD schemas in the tests.",

    // Project - Zero Click
    zeroclickName: "Zero Click - AI for Company Rules",
    zeroclickTag: "2nd place · BBTS Hackathon",
    zeroclickDesc: "2nd place at the BBTS (BB Tecnologia e Serviços) hackathon in November 2026, built as a team. Zero Click (Raiz IQ) is a copilot that answers questions about a company's internal rules, such as vacation, innovation and contracts, always citing the document, item and version. I was responsible for the back-end: a Python and FastAPI API with search filtered by each person's department and clearance, calculators for deadlines and approval limits, triage of uploaded files (confidentiality and owner department), an audit trail on Neon Postgres and an automated test suite.",
    zeroclickCuriosity: "The AI never does the math: deadlines and approval limits come from calculators written in code. When the documents don't cover the question, it says so instead of making up an answer, and a bank of 33 questions with an answer key checks that.",

    // Project - Lunar Expedition
    lunarName: "Lunar Expedition - 3D Moon Landing Sites",
    lunarTag: "NASA Space Apps 2026",
    lunarDesc: "Web app made for the NASA Space Apps Challenge 2026 to compare lunar landing sites and dates. On a real-time 3D Moon built from NASA LRO data, it shows where the Sun and the Earth are against the real terrain horizon, the power and communication windows for the next 30 days, a sunlight map around the site and rover routes.",
    lunarCuriosity: "Everything runs in the browser, with no server: the terrain horizon is computed in 720 directions, up to 300 km away, and the results were checked against NASA's JPL Horizons.",

    // Project - LinkedIn Manager
    linkedinName: "LinkedIn Manager",
    linkedinTag: "AI & Official API",
    linkedinDesc: "Personal dashboard to write, approve, schedule and publish LinkedIn posts using only the official API. Claude drafts the post in my tone of voice, I edit and approve it, and GitHub Actions publishes it at the scheduled time. Login via OAuth 2.0/OIDC, encrypted token, and data export and deletion (LGPD).",
    linkedinCuriosity: "Nothing is published without manual approval, and each post is locked in the database before being sent, so the same post never goes out twice.",

    // Project - Use Bro
    usebroName: "Use Bro - Menswear Store",
    usebroTag: "E-commerce",
    usebroDesc: "Menswear store with catalog, cart that closes the order on WhatsApp and a mini-ERP: products with CSV import, orders, customers and a sales chart. Built with Next.js, Prisma and Neon Postgres.",
    usebroCuriosity: "The order doesn't need online payment: the cart becomes a ready-made WhatsApp message, and the order still shows up in the admin panel to be confirmed.",

    // Project - Glaydstone
    glaydstoneName: "Glaydstone Daniel Advocacia",
    glaydstoneTag: "Landing Page",
    glaydstoneDesc: "Landing page for a labor and social security law firm: practice areas, advantages, testimonials and direct contact via WhatsApp, with Framer Motion animations and attention to accessibility (respects reduced motion). It also has a dedicated BPC/LOAS page for Google Ads campaigns, with conversion tracking and a privacy policy.",
    glaydstoneCuriosity: "The contact buttons use a custom radial reveal effect: on hover, the color spreads from the center like a ripple, built with Framer Motion's useAnimate.",

    // Contact
    contactTitle: "Contact Me!",
    fullName: "Full Name",
    emailAddr: "E-mail Address",
    yourMsg: "Your Message",
    sendMsg: "Send Message",
    sending: "Sending...",
    successMsg: "Message sent successfully!",
    errorMsg: "Failed to send message",

    // Cookie
    sysNotif: "System Notification",
    cookieText: "We use cookies to enhance your experience, track user preferences, and analyze our traffic. By clicking \"Accept\", you agree to our use of cookies.",
    reject: "Reject",
    accept: "Accept",

    // Portfolio wrapper
    profile: "Profile",

    // Terminal
    terminalOpen: "Open terminal (Ctrl+K)",
    terminalPlaceholder: "Type a command or search...",
    terminalNav: "Navigate",
    terminalInfo: "About",
    cmdWhoami: "Who is Thiago",
    terminalActions: "Actions",
    terminalHint: "↑↓ navigate · ↵ run · esc close",
    closeWindow: "Close",
    cmdProfile: "Profile & experience",
    cmdSkills: "Skills & projects",
    cmdContact: "Contact",
    cmdLanguage: "Mudar para Português",
    cmdGithub: "Open GitHub",
    cmdLinkedin: "Open LinkedIn",
    sudoHire: "Hire Thiago",
    sudoGranted: "[sudo] permission granted. Opening contact form...",

    // Easter egg Pac-Man
    cmdPacman: "Play Pac-Man",
    pacmanRestart: "restart",
    pacmanHint: "arrows/WASD or swipe · esc to exit",

    // Chat com IA
    cmdChat: "Ask the AI about Thiago",
    chatAsk: "Ask the AI",
    chatPlaceholder: "Ask something about Thiago...",
    chatWelcome: "Hi! I'm the AI assistant of this portfolio. Ask me about Thiago's projects, skills or experience.",
    chatThinking: "thinking...",
    chatBusy: "The AI is busy right now, but here's what I found in the portfolio:",
    chatNoLocal: "The AI is busy right now and I couldn't find that in the portfolio. Try whoami, ls projetos or cat skills.txt, or reach Thiago through the contact form.",
    chatRateLimited: "Too many questions in a short time. Wait a few minutes and try again.",
    chatBack: "commands",
    chatHint: "↵ send · esc close",
  },
  pt: {
    // Profile
    role: "Dev Full stack",
    intro: "Olá, eu me chamo Thiago Medeiros, sou um desenvolvedor full-stack apaixonado por criar soluções web inovadoras e eficientes. Uso meu amplo conhecimento de tecnologias e ferramentas para transformar ideias em aplicações práticas e de alta qualidade. Meu foco é construir experiências digitais intuitivas, seguras e escaláveis, sempre atento aos detalhes e às melhores práticas de desenvolvimento.",
    downloadCv: "Baixar CV",
    contactMe: "Contate-me",

    // Work & Education
    workExperience: "Experiência de Trabalho",
    job1Title: "Prefeitura de Jaboatão dos Guararapes",
    job1Desc: "Projeto na Secretaria de Educação: Auxiliando no Desenvolvimento de Softwares e suporte aos usuários do sistema, segurança de sistemas e dando apoio na construção e manutenção de banco de dados e rede.",
    job2Title: "Desenvolvedor Back-end",
    job2Desc: "Projeto de desenvolvimento de software, criando um sistema de gerenciamento de clientes e funcionários, utilizando nestjs, react, node.js e mongodb.",
    job3Title: "Desenvolvedor Full Stack Freelancer",
    job3Desc: "Sistemas sob medida para empresas: lojas online com painel administrativo, integração com ERP (Map-OS) e emissão de notas fiscais (NFS-e, NF-e de retorno e MDF-e) direto na SEFAZ. Clientes: GranDiesel, Use Bro e Glaydstone Daniel Advocacia.",
    education: "Educação",
    edu1Title: "Faculdade de Boa viagem",
    edu1Desc: "Essa é a faculdade onde faço o bacharelado em Ciência da Computação. Atualmente estou no 7º período, em busca de novas experiências.",
    present: "Atual",
    edu2Title: "Curso de programação CS50 Harvard",
    edu2Desc: "Curso de programação CS50 Harvard, que me ensina a programar em Python, HTML, CSS, JavaScript, entre outros.",

    // Skills
    mySkills: "Minhas Habilidades",
    codingSkills: "Habilidades de Código",
    frontend: "Front-End",
    backend: "Back-End",
    database: "Banco de Dados",
    devopsAi: "DevOps, IA e Práticas",
    skillLegendBase: "linguagem ou base",
    skillLegendUses: "frameworks e ferramentas",
    skillAiOrchestration: "Orquestração de IA",

    // Portfolio
    latestProject: "Projetos",
    liveDemo: "Demonstração",
    techUsed: "Tecnologias:",
    project1Desc: "Assistente de IA pessoal com integração de voz em tempo real. Capaz de automatizar tarefas no Windows, gerenciar arquivos, controlar periféricos e navegar na web de forma autônoma via comandos de voz.",
    sourceCode: "Código Fonte",
    backendCode: "Código do Back-End",
    frontendCode: "Código do Front-End",
    livePreview: "Ver Online",
    privateCode: "Código privado (projeto de cliente)",
    project2Desc: "Fiz esta demo só para ver o quanto o CSS 3D é poderoso, e acabei me empolgando... Também fiquei curioso para ver se CSS serve para fazer jogos (alerta de spoiler: não serve muito).",
    moreProjects: "Mais Projetos",

    curiosityLabel: "Curiosidade: ",
    
    // Project - Jarvis
    jarvisName: "J.A.R.V.I.S AI Assistant",
    jarvisTag: "Destaque",
    jarvisDesc: "Assistente por voz em tempo real com Gemini Realtime e LiveKit. Lembra de fatos entre sessões (Mem0) e executa tarefas no PC: navega e clica em sites, pesquisa na web, abre projetos e cria arquivos.",
    jarvisCuriosity: "Ao se despedir, ele salva um resumo da conversa e começa a próxima sessão lembrando do que vocês falaram. E se você disser 'Silêncio Rádio', ele para de falar na hora.",
    
    // Project - GTA I
    gtaName: "GTA I CSS3D",
    gtaTag: "Visual CSS3D",
    gtaDesc: "Uma recriação visual do clássico GTA I utilizando HTML e puro CSS3D para renderizar a perspectiva 3D sem usar Canvas ou WebGL.",
    gtaCuriosity: "É um experimento para testar os limites da renderização CSS 3D. Ele simula profundidade e ângulos de câmera puramente com elementos do DOM.",
    
    // Project - Pacman
    pacmanName: "Pacman JS",
    pacmanTag: "Game Dev",
    pacmanDesc: "Um clone completo do clássico jogo Pac-Man, totalmente desenvolvido em JavaScript, HTML5 Canvas e CSS.",
    pacmanCuriosity: "Os fantasmas acham o caminho pelo labirinto com uma busca em largura (BFS): patrulham os cantos e perseguem o Pac-Man quando ele chega perto.",

    // Project - AlunoBD
    alunobdName: "CRUD Java AlunoBD",
    alunobdTag: "Back-End",
    alunobdDesc: "Um sistema simples de CRUD de Alunos desenvolvido em Java nativo conectado a um banco de dados PostgreSQL.",
    alunobdCuriosity: "Foi um projeto essencial para entender na prática a conexão entre uma aplicação desktop feita em Java e um banco de dados relacional (PostgreSQL) utilizando o JDBC.",

    // Project - VagasIA
    vagasiaName: "VagasIA - Automação de Vagas",
    vagasiaTag: "Automação & IA",
    vagasiaDesc: "Uma automação inteligente em Python que usa o Google Gemini Vision para ler prints de vagas, extrai os dados, gera e-mails de candidatura personalizados e envia automaticamente.",
    vagasiaCuriosity: "O robô detecta se a vaga é em Português, Inglês ou Espanhol, escreve a carta de apresentação no idioma certo e até anexa a versão correta do currículo!",

    // Project - Mapa Recife
    mapaRecifeName: "Mapa Comercial Recife",
    mapaRecifeTag: "App Desktop",
    mapaRecifeDesc: "Um aplicativo nativo para Windows feito em CustomTkinter que exibe um mapa interativo de Recife com pontos comerciais reais extraídos do OpenStreetMap em tempo real.",
    mapaRecifeCuriosity: "Criei um sistema de cache inteligente local que salva os dados da Overpass API, permitindo que a busca funcione instantaneamente nas próximas execuções sem depender da internet.",

    // Projeto - GranDiesel
    grandieselName: "GranDiesel - Loja de Peças e Notas Fiscais",
    grandieselTag: "Projeto Principal",
    grandieselDesc: "Sistema completo para uma empresa de linha pesada e pneumática: catálogo de peças com orçamento pelo WhatsApp e login por código no e-mail, painel administrativo (produtos, clientes, pedidos, financeiro, funcionários), integração com o ERP Map-OS e emissão de notas fiscais (NFS-e e NF-e modelo 55) direto na SEFAZ, com certificado digital A1, assinatura do XML e DANFE em PDF. Emite a NF-e de retorno de conserto a partir da nota de remessa do cliente e o MDF-e (manifesto de carga) da coleta e da entrega das peças, com encerramento, cancelamento, inclusão de condutor e DAMDFE em PDF. As notas já saem com os códigos de IBS e CBS da reforma tributária. Cobrança da oficina: boleto via Asaas, botão \"Faturar\" que emite a nota e gera o boleto de uma vez, e-mail automático quando a OS fica pronta e números da oficina no painel (OS em andamento, prontas sem cobrança, tempo médio de serviço). A home tem um caminhão 3D interativo (three.js, modelado no Blender) que vira foto no celular e em conexão lenta, além de SEO local com dados schema.org, sitemap e imagem de compartilhamento.",
    grandieselCuriosity: "As notas de remessa para conserto chegam sozinhas: a cada 15 minutos o site baixa da SEFAZ as notas emitidas contra a empresa, e todo XML gerado é validado contra os schemas XSD oficiais nos testes.",

    // Projeto - Zero Click
    zeroclickName: "Zero Click - IA para Normas da Empresa",
    zeroclickTag: "2º lugar · Hackathon BBTS",
    zeroclickDesc: "2º lugar no hackathon da BBTS (BB Tecnologia e Serviços), em novembro de 2026, feito em equipe. O Zero Click (Raiz IQ) é um copiloto que responde dúvidas sobre as normas internas da empresa, como férias, inovação e contratos, sempre citando o documento, o item e a versão. Eu cuidei do back-end: API em Python e FastAPI com busca filtrada pelo setor e pela habilitação de cada pessoa, calculadoras de prazos e alçadas, triagem dos arquivos enviados (sigilo e setor dono), trilha de auditoria no Neon Postgres e testes automatizados.",
    zeroclickCuriosity: "A IA não faz conta: prazos e alçadas saem de calculadoras em código. Quando os documentos não cobrem a pergunta, ela avisa em vez de inventar uma resposta, e um banco de 33 perguntas com gabarito confere isso.",

    // Projeto - Lunar Expedition
    lunarName: "Lunar Expedition - Pouso na Lua em 3D",
    lunarTag: "NASA Space Apps 2026",
    lunarDesc: "App web feito para o NASA Space Apps Challenge 2026 que compara locais e datas de pouso na Lua. Em uma Lua 3D em tempo real, montada com dados da missão LRO da NASA, ele mostra onde o Sol e a Terra estão em relação ao horizonte real do terreno, as janelas de energia e comunicação dos próximos 30 dias, um mapa de iluminação em volta do local e rotas para o rover.",
    lunarCuriosity: "Tudo roda no navegador, sem servidor: o horizonte do terreno é calculado em 720 direções, até 300 km de distância, e os resultados foram conferidos com o JPL Horizons, da NASA.",

    // Projeto - LinkedIn Manager
    linkedinName: "LinkedIn Manager",
    linkedinTag: "IA & API Oficial",
    linkedinDesc: "Painel pessoal para escrever, aprovar, agendar e publicar posts no LinkedIn usando só a API oficial. O Claude escreve o rascunho no meu tom de voz, eu edito e aprovo, e o GitHub Actions publica no horário marcado. Login com OAuth 2.0/OIDC, token criptografado e exportação e exclusão dos dados (LGPD).",
    linkedinCuriosity: "Nada é publicado sem aprovação manual, e cada post é travado no banco antes do envio, então o mesmo post nunca sai duas vezes.",

    // Projeto - Use Bro
    usebroName: "Use Bro - Loja de Moda Masculina",
    usebroTag: "E-commerce",
    usebroDesc: "Loja de moda masculina com catálogo, carrinho que fecha o pedido no WhatsApp e mini-ERP: produtos com importação por CSV, pedidos, clientes e gráfico de vendas. Feita com Next.js, Prisma e Neon Postgres.",
    usebroCuriosity: "O pedido não precisa de pagamento online: o carrinho vira uma mensagem pronta no WhatsApp, e o pedido ainda aparece no painel para ser confirmado.",

    // Projeto - Glaydstone
    glaydstoneName: "Glaydstone Daniel Advocacia",
    glaydstoneTag: "Landing Page",
    glaydstoneDesc: "Landing page de um escritório de advocacia trabalhista e previdenciária: áreas de atuação, vantagens, depoimentos e contato direto pelo WhatsApp, com animações em Framer Motion e cuidado com acessibilidade (respeita quem prefere menos movimento). Tem também uma página só sobre BPC/LOAS para campanhas no Google Ads, com medição de conversão e política de privacidade.",
    glaydstoneCuriosity: "Os botões de contato têm um efeito próprio de revelação radial: ao passar o mouse, a cor se espalha a partir do centro, feito com o useAnimate do Framer Motion.",

    // Contact
    contactTitle: "Contate-me!",
    fullName: "Nome Completo",
    emailAddr: "Endereço de E-mail",
    yourMsg: "Sua Mensagem",
    sendMsg: "Enviar Mensagem",
    sending: "Enviando...",
    successMsg: "Mensagem enviada com sucesso!",
    errorMsg: "Erro ao enviar mensagem",

    // Cookie
    sysNotif: "Notificação do Sistema",
    cookieText: "Usamos cookies para melhorar sua experiência, rastrear preferências e analisar nosso tráfego. Ao clicar \"Aceitar\", você concorda com o uso de cookies.",
    reject: "Rejeitar",
    accept: "Aceitar",

    // Portfolio wrapper
    profile: "Perfil",

    // Terminal
    terminalOpen: "Abrir terminal (Ctrl+K)",
    terminalPlaceholder: "Digite um comando ou busque...",
    terminalNav: "Navegar",
    terminalInfo: "Sobre",
    cmdWhoami: "Quem é o Thiago",
    terminalActions: "Ações",
    terminalHint: "↑↓ navegar · ↵ executar · esc fechar",
    closeWindow: "Fechar",
    cmdProfile: "Perfil e experiência",
    cmdSkills: "Habilidades e projetos",
    cmdContact: "Contato",
    cmdLanguage: "Switch to English",
    cmdGithub: "Abrir GitHub",
    cmdLinkedin: "Abrir LinkedIn",
    sudoHire: "Contratar o Thiago",
    sudoGranted: "[sudo] permissão concedida. Abrindo formulário de contato...",

    // Easter egg Pac-Man
    cmdPacman: "Jogar Pac-Man",
    pacmanRestart: "reiniciar",
    pacmanHint: "setas/WASD ou deslize · esc sai",

    // Chat com IA
    cmdChat: "Pergunte à IA sobre o Thiago",
    chatAsk: "Perguntar à IA",
    chatPlaceholder: "Pergunte algo sobre o Thiago...",
    chatWelcome: "Oi! Sou o assistente de IA deste portfólio. Pergunte sobre os projetos, habilidades ou experiência do Thiago.",
    chatThinking: "pensando...",
    chatBusy: "A IA está ocupada agora, mas encontrei isto no portfólio:",
    chatNoLocal: "A IA está ocupada agora e não achei isso no portfólio. Tente whoami, ls projetos ou cat skills.txt, ou fale com o Thiago pelo formulário de contato.",
    chatRateLimited: "Muitas perguntas em pouco tempo. Espere alguns minutos e tente de novo.",
    chatBack: "comandos",
    chatHint: "↵ enviar · esc fechar",
  }
};
