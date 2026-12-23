const formatContent = {
  podcast: {
    title: "Podcast",
    copy: "Uma conversa pode virar episódio, série ou conteúdo para compartilhar. Conte à equipe a ideia, quem participa e o formato que imaginou.",
    message: "Oi! Queria conversar sobre uma gravação de podcast. Posso explicar a ideia e entender a estrutura e a disponibilidade?"
  },
  entrevista: {
    title: "Entrevista",
    copy: "Uma boa entrevista começa com espaço para ouvir. Fale sobre quem participa, o tema e o tipo de registro que você está planejando.",
    message: "Oi! Queria conversar sobre uma gravação de entrevista. Posso explicar a ideia e entender a estrutura e a disponibilidade?"
  },
  videoaula: {
    title: "Videoaula",
    copy: "Organize a gravação de uma aula em vídeo e leve sua ideia para uma conversa com a equipe sobre formato, espaço e próximos passos.",
    message: "Oi! Queria conversar sobre uma gravação de videoaula. Posso explicar a ideia e entender a estrutura e a disponibilidade?"
  },
  outro: {
    title: "Outro projeto",
    copy: "Tem outra produção em mente? Conte o que quer criar. A equipe pode conversar com você sobre o formato e os detalhes necessários.",
    message: "Oi! Tenho uma ideia de produção audiovisual e queria conversar sobre o formato e a estrutura do Estúdio REC."
  }
};

const tabs = [...document.querySelectorAll(".format-option")];
const panel = document.querySelector("#format-detail");
const title = document.querySelector("#detail-title");
const copy = document.querySelector("#detail-copy");
const cta = document.querySelector("#format-cta");

function chooseFormat(tab, focus = false) {
  const item = formatContent[tab.dataset.format];
  tabs.forEach((button) => {
    const selected = button === tab;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-selected", String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  panel.setAttribute("aria-labelledby", tab.id);
  title.textContent = item.title;
  copy.textContent = item.copy;
  cta.href = `https://wa.me/5582999489077?text=${encodeURIComponent(item.message)}`;
  if (focus) tab.focus();
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => chooseFormat(tab));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (index + (["ArrowDown", "ArrowRight"].includes(event.key) ? 1 : -1) + tabs.length) % tabs.length;
    chooseFormat(tabs[next], true);
  });
});

const revealObserver = "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ? new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    }), { threshold: 0.12 })
  : null;

if (revealObserver) {
  document.querySelectorAll(".section-heading,.format-layout,.studio-photo-wrap,.studio-copy,.contact-copy,.location-card").forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
}
