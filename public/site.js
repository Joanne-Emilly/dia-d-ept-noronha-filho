const byId = id => document.getElementById(id);
function element(tag, text, parent) {
  const item = document.createElement(tag);
  item.textContent = text;
  parent.append(item);
  return item;
}
function showYear(year) {
  [...byId("etapas").children].forEach((button,i) => button.setAttribute("aria-pressed",i === year));
  const panel = byId("etapa");
  panel.replaceChildren();
  ["O que vou aprender?","O que vou praticar?","O que poderei criar?"].forEach((title,i) => {
    const block = element("div","",panel);
    element("h4",title,block);
    element("p",trilha[year][i+1],block);
  });
}
trilha.forEach(([title],i) => {
  const button = element("button",(i+1)+"º ano · "+title,byId("etapas"));
  button.setAttribute("aria-controls","etapa");
  button.onclick = () => showYear(i);
});
showYear(0);
const subjects = [
 ["Arquitetura de Computadores","O armazenamento guarda o jogo, a RAM mantém os dados em uso e o processador executa instruções. A placa-mãe conecta as peças, e periféricos como teclado e monitor permitem jogar.","Investigue o que cada peça faz ao abrir seu jogo favorito."],
 ["Lógica e Técnicas de Programação","Um algoritmo organiza instruções. Variáveis guardam valores, condições escolhem caminhos e repetições refazem passos.","Programe um jogo que dá pistas até alguém adivinhar o número."],
 ["Redes de Computadores","Dispositivos se comunicam em redes locais. O Wi-Fi conecta o celular à rede e o roteador encaminha os dados até outras redes na internet.","Desenhe o caminho de um pedido do celular até o site da feira."],
 ["Banco de Dados e Modelagem de Dados (SQL)","Organize informações em tabelas, relacione registros e faça perguntas aos dados usando SQL.","Monte um catálogo e encontre os jogos de aventura."],
 ["Metodologias Ágeis de Desenvolvimento","Planeje em equipe, divida tarefas e faça pequenas entregas. O quadro Kanban mostra o andamento.","Mova as tarefas do jogo entre A fazer, Em andamento e Concluído."],
 ["Mentoria Tech","Na programação web, HTML organiza o conteúdo, CSS define sua aparência e JavaScript faz a página reagir.","Crie um placar que muda quando alguém acerta."],
 ["Pensamento Computacional","Decomposição divide problemas, reconhecimento de padrões identifica semelhanças, abstração seleciona o essencial e algoritmos organizam os passos.","Divida uma votação em etapas, monte uma página web para a pesquisa e use Python para descobrir quais projetos receberam mais votos."]
];
subjects.forEach(([name,study,task]) => {
  const card = element("details","",byId("componentes"));
  element("summary",name,card);
  element("p",study,card);
  element("p","Na prática · "+task,card);
});
function cards(id,rows) {
  rows.forEach(([title,...lines]) => {
    const card = element("article","",byId(id));
    element("h3",title,card);
    lines.forEach(line => element("p",line,card));
  });
}
cards("galeria",[
 ["Jogo educativo","Como revisar sem decorar? Crie um jogo de pistas que explica cada resposta.","Lógica e Técnicas de Programação · Mentoria Tech"],
 ["Site da feira","Como encontrar os estandes? Monte um guia com mapa, horários e atrações.","Mentoria Tech · Redes de Computadores"],
 ["Catálogo digital da biblioteca","Como localizar um livro? Construa uma busca por título, autor ou assunto.","Banco de Dados e Modelagem de Dados · Mentoria Tech"],
 ["Sistema de agendamento dos espaços escolares","Como evitar duas reservas ao mesmo tempo? Crie uma agenda que verifica o laboratório antes de confirmar.","Banco de Dados e Modelagem de Dados · Lógica e Técnicas de Programação"],
 ["Painel de dados com Python","Qual atração recebeu mais votos? Transforme as respostas dos visitantes em um gráfico.","Pensamento Computacional · Metodologias Ágeis de Desenvolvimento"]
]);
cards("carreiras",[
 ["Desenvolvimento web","Crie páginas que funcionam no celular, como o guia da feira feito em Mentoria Tech."],
 ["Suporte técnico","Investigue por que um computador perdeu o Wi-Fi usando o mapa de conexões praticado em Redes."],
 ["Testes de software","Tente reservar o mesmo laboratório para duas turmas no mesmo horário e confira se a agenda impede o conflito."],
 ["Apoio em atividades de dados","Organize respostas de uma pesquisa e confira os totais, como no painel de votos com Python."]
]);
const game = byId("jogo");
let round, position, score;
function start() {
  const pool = [...perguntas];
  round = [];
  while (round.length < 5) round.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
  position = 0;
  score = 0;
  question();
}
function focusHeading(title) {
  const heading = element("h3",title,game);
  heading.tabIndex = -1;
  heading.focus();
}
function question() {
  game.replaceChildren();
  element("p","Pergunta "+(position+1)+" de 5",game);
  const [prompt,choices,key,why] = round[position];
  focusHeading(prompt);
  let selected = null, locked = false;
  const buttons = choices.map((choice,i) => {
    const button = element("button",choice,game);
    button.className = "option";
    button.setAttribute("aria-pressed","false");
    button.onclick = () => {
      if (locked) return;
      selected = i;
      buttons.forEach((item,j) => item.setAttribute("aria-pressed",j === i));
      confirm.disabled = false;
    };
    return button;
  });
  const feedback = element("p","",game);
  feedback.setAttribute("role","status");
  const confirm = element("button","Confirmar resposta",game);
  confirm.disabled = true;
  confirm.onclick = () => {
    if (selected === null || locked) return;
    locked = true;
    const correct = selected === key;
    if (correct) score++;
    buttons.forEach(item => item.disabled = true);
    feedback.textContent = (correct ? "✓ Você acertou! " : "✕ Resposta incorreta. ")+why;
    confirm.hidden = true;
    const next = element("button",position === 4 ? "Ver resultado" : "Próxima pergunta",game);
    next.focus();
    next.onclick = () => {position++; if(position === 5) result(); else question();};
  };
}
function result() {
  game.replaceChildren();
  focusHeading(score+" de 5 acertos");
  element("p",score === 5 ? "Parabéns! Você acertou todas as perguntas e ganhou um brinde! Mostre esta tela à equipe do estande." : score >= 3 ? "Faltou pouco!" : "Continue explorando!",game);
  if(score < 5) {
    element("button","Tentar novamente",game).onclick = start;
    const link = element("a","Explorar o curso",game);
    link.href = "#curso";
    link.style.margin = "0 1rem";
  }
  element("button","Iniciar nova partida",game).onclick = start;
}
byId("iniciar").onclick = start;

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
function setupShelf(track) {
  const heading = track.previousElementSibling;
  heading.id = track.id + "-titulo";
  track.classList.add("shelf");
  track.setAttribute("role", "region");
  track.setAttribute("aria-labelledby", heading.id);
  track.tabIndex = 0;
  const controls = document.createElement("div");
  controls.className = "shelf-controls";
  track.before(controls);
  function move(direction) {
    const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
    const index = Math.round(track.scrollLeft / step) + direction;
    track.scrollTo({left: index * step, behavior: reducedMotion.matches ? "instant" : "smooth"});
  }
  const arrows = [-1, 1].map(direction => {
    const button = element("button", direction < 0 ? "←" : "→", controls);
    button.setAttribute("aria-label", heading.textContent + (direction < 0 ? " — card anterior" : " — próximo card"));
    button.setAttribute("aria-controls", track.id);
    button.onclick = () => move(direction);
    return button;
  });
  function update() {
    arrows[0].disabled = track.scrollLeft <= 1;
    arrows[1].disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
  }
  track.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  });
  track.addEventListener("scroll", update, {passive:true});
  new ResizeObserver(update).observe(track);
  update();
}
["galeria", "carreiras"].forEach(id => setupShelf(byId(id)));

const hero = document.querySelector(".hero");
let framePending = false;
function updateDepth() {
  framePending = false;
  const scrollRange = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = Math.min(1, Math.max(0, window.scrollY / scrollRange));
  document.body.style.setProperty("--page-depth", ((progress - 0.5) * window.innerHeight * 0.10) + "px");
  const offset = Math.min(window.scrollY, hero.offsetHeight);
  hero.style.setProperty("--depth", Math.min(100, offset * 0.19) + "px");
  hero.style.setProperty("--float", Math.min(45, offset * 0.09) + "px");
}
function queueDepth() {
  if (framePending || reducedMotion.matches) return;
  framePending = true;
  requestAnimationFrame(updateDepth);
}
window.addEventListener("scroll", queueDepth, {passive:true});
reducedMotion.addEventListener("change", queueDepth);
queueDepth();

const themeButton = byId("tema");
const systemTheme = matchMedia("(prefers-color-scheme: dark)");
let chosenTheme;
try { chosenTheme = localStorage.getItem("tema-feira"); } catch {}
function applyTheme() {
  const dark = chosenTheme === "dark" || (chosenTheme !== "light" && systemTheme.matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  themeButton.setAttribute("aria-pressed", String(dark));
  themeButton.textContent = dark ? "☾ Tema escuro" : "☀ Tema claro";
}
themeButton.onclick = () => {
  chosenTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("tema-feira", chosenTheme); } catch {}
  applyTheme();
};
systemTheme.addEventListener("change", applyTheme);
applyTheme();

const projectTabs = [...document.querySelectorAll(".abas-projetos [role=tab]")];
function selectProjectTab(active) {
  for (const tab of projectTabs) {
    const selected = tab === active;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    byId(tab.getAttribute("aria-controls")).hidden = !selected;
  }
}
projectTabs.forEach((tab, i) => {
  tab.onclick = () => selectProjectTab(tab);
  tab.onkeydown = event => {
    const last = projectTabs.length - 1;
    const next = {ArrowLeft:(i+last)%projectTabs.length, ArrowRight:(i+1)%projectTabs.length, Home:0, End:last}[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectProjectTab(projectTabs[next]);
    projectTabs[next].focus();
  };
});
function openLinkedProjectTab() {
  const tab = projectTabs.find(item => "#" + item.getAttribute("aria-controls") === location.hash);
  if (tab) { selectProjectTab(tab); byId(tab.getAttribute("aria-controls")).scrollIntoView(); }
}
openLinkedProjectTab();
window.addEventListener("hashchange", openLinkedProjectTab);
