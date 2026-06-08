const whatsAppLink = "https://wa.me/5512996162383?text=Ola%2C%20Dr.%20Fabio%20Augusto.%20Gostaria%20de%20agendar%20uma%20consulta%20juridica%20referente%20aos%20meus%20direitos.";

const areas = [
  {
    id: "direito-penal",
    title: "Direito Penal",
    subtitle: "Defesa criminal estrategica",
    description: "Atuacao agil e tecnica em inqueritos policiais, procedimentos investigatorios qualificados, audiencias de instrucao e sustentacao oral nos Tribunais, preservando garantias e liberdades fundamentais.",
    imageUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=600&h=400",
    articleTitle: "A Atuacao Estrategica e Preventiva no Direito Penal Moderno",
    articleContent: [
      "A defesa criminal e um dos pilares mais fundamentais do Estado Democratico de Direito. No escritorio Fabio Augusto Advocacia, entendemos que o acompanhamento minucioso de cada ato processual faz toda a diferenca para o resguardo da liberdade do individuo.",
      "Nossa metodologia e pautada na investigacao defensiva, onde analisamos detalhadamente provas, pericias e depoimentos de forma a construir uma tese tecnica inabalavel.",
      "Nao delegue sua liberdade ou a de seus familiares a solucoes genericas. Atuamos com acompanhamento presencial em delegacias, audiencias de custodia e defesas complexas em sede de Tribunal do Juri."
    ]
  },
  {
    id: "processo-penal",
    title: "Processo Penal",
    subtitle: "Garantismo e eficacia juridica",
    description: "Atuacao focada no acompanhamento estrategico das fases inquisitiva e judicial: Habeas Corpus, revogacao de prisoes, relaxamento de flagrantes e recursos criminais robustos.",
    imageUrl: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=600&h=400",
    articleTitle: "O Garantismo Processual como Salvaguarda da Liberdade Individual",
    articleContent: [
      "O Processo Penal moderno nao deve ser encarado como instrumento de punicao automatica, mas como um conjunto estrutural de limites contra o arbitrio estatal.",
      "Nossa banca trabalha prontamente em regime de urgencia para propor Habeas Corpus, pedidos de revogacao e relaxamento de prisao temporaria ou preventiva.",
      "Contamos com monitoramento constante de andamentos para intervir de maneira imediata em caso de constrangimentos e abusos de autoridade."
    ]
  },
  {
    id: "direito-civil",
    title: "Direito Civil",
    subtitle: "Seguranca contratual e patrimonial",
    description: "Contratos de alta complexidade, litigios possessorios, indenizacoes por danos morais e materiais, direito imobiliario, cobrancas e contencioso civil.",
    imageUrl: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=80&w=600&h=400",
    articleTitle: "Planejamento e Solucoes no Direito Civil Contemporaneo",
    articleContent: [
      "A seguranca de seus bens, negocios e contratos depende de uma base juridica forte. No ambito civil, o escritorio presta consultoria consultiva e contenciosa diferenciada.",
      "Em questoes de Direito Imobiliario e Posse, promovemos regularizacao adequada de imoveis, usucapiao, defesa em inventarios patrimoniais e protecao possessoria.",
      "Nosso enfoque inicial baseia-se na negociacao extrajudicial estrategica, visando solucoes celeres e de menor custo emocional e financeiro."
    ]
  },
  {
    id: "direito-de-familia",
    title: "Direito de Familia",
    subtitle: "Seguranca de vinculos e heranca",
    description: "Guia humanizado em divorcio, guarda, convivencia de menores, pensao alimenticia, partilha de bens, inventarios e testamentos.",
    imageUrl: "https://images.unsplash.com/photo-1581579438747-1dc8d1e0ca96?auto=format&fit=crop&q=80&w=600&h=400",
    articleTitle: "Relacoes Familiares e Sucessoes: Aspectos Praticos e Resolucao de Conflitos",
    articleContent: [
      "O Direito de Familia exige sensibilidade impar que vai alem das solucoes frias das leis escritas. Compreendemos a dor e o desgaste emocional inerentes a divorcios e partilhas.",
      "Entregamos assessoria juridica humanizada com tecnicas de mediacao ativa para solucionar de forma consensual inventarios, guarda e pensao alimenticia.",
      "Quando o litigio e inevitavel, atuamos para defender o bem-estar e o direito material e imaterial dos nossos assessorados."
    ]
  }
];

const header = document.querySelector(".header");
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
});

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const areaGrid = document.querySelector("#area-grid");
const areasHead = document.querySelector("#areas-head");
const articleView = document.querySelector("#article-view");
const articleBack = document.querySelector("#article-back");

areas.forEach((area, index) => {
  const card = document.createElement("article");
  card.className = "reveal";
  card.style.transitionDelay = `${index * 90}ms`;
  card.innerHTML = `
    <div class="card-top">
      <img src="${area.imageUrl}" alt="${area.title}" referrerpolicy="no-referrer">
    </div>
    <div class="card-body">
      <small>${area.subtitle}</small>
      <h3>${area.title}</h3>
      <p>${area.description.slice(0, 150)}...</p>
      <button type="button">Ler artigo completo</button>
    </div>
  `;
  card.querySelector("button").addEventListener("click", () => showArticle(area));
  areaGrid.appendChild(card);
});

function showArticle(area) {
  areaGrid.hidden = true;
  areasHead.hidden = true;
  articleView.hidden = false;
  document.querySelector("#article-img").src = area.imageUrl;
  document.querySelector("#article-img").alt = area.title;
  document.querySelector("#article-category").textContent = `Artigo Exclusivo - ${area.title}`;
  document.querySelector("#article-title").textContent = area.articleTitle;
  document.querySelector("#article-text").innerHTML = area.articleContent.map((paragraph) => `<p>${paragraph}</p>`).join("");
  document.querySelector("#article-whatsapp").href = `${whatsAppLink}&text=Ola%2C%20estava%20lendo%20o%20artigo%20sobre%20${encodeURIComponent(area.title)}%20e%20gostaria%20de%20esclarecer%20algumas%20duvidas.`;
  document.querySelector("#areas").scrollIntoView({ behavior: "smooth", block: "start" });
}

articleBack.addEventListener("click", () => {
  articleView.hidden = true;
  areaGrid.hidden = false;
  areasHead.hidden = false;
  document.querySelector("#areas").scrollIntoView({ behavior: "smooth", block: "start" });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const whatsappWrap = document.querySelector(".whatsapp-wrap");
setTimeout(() => whatsappWrap.classList.add("show"), 4000);
setTimeout(() => whatsappWrap.classList.remove("show"), 9000);
