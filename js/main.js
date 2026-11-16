const btn = document.querySelector(".menu-btn"),
      nav = document.getElementById("menu");

btn.addEventListener("click", () => {
  const o = nav.classList.toggle("aberto");
  btn.setAttribute("aria-expanded", o);
});

const lb = document.getElementById("lb");
if (lb) {
  const itens = [...document.querySelectorAll(".item")],
        m = lb.querySelector(".m");
  let i = 0;

  const abrir = n => {
    i = (n + itens.length) % itens.length;
    const e = itens[i];
    m.innerHTML = "";
    if (e.dataset.video) {
      const v = document.createElement("video");
      v.src = e.dataset.video;
      v.controls = true;
      v.autoplay = true;
      v.playsInline = true;
      m.append(v);
    } else {
      const g = document.createElement("img");
      g.src = e.dataset.full;
      g.alt = e.querySelector("img").alt;
      m.append(g);
    }
    lb.classList.add("on");
    document.body.style.overflow = "hidden";
    document.getElementById("fecha").focus();
  };

  const fechar = () => {
    lb.classList.remove("on");
    m.innerHTML = "";
    document.body.style.overflow = "";
  };

  itens.forEach((e, n) => e.addEventListener("click", () => abrir(n)));
  document.getElementById("fecha").onclick = fechar;
  document.getElementById("ant").onclick = () => abrir(i - 1);
  document.getElementById("prox").onclick = () => abrir(i + 1);
  lb.addEventListener("click", e => {
    if (e.target === lb) fechar();
  });
  document.addEventListener("keydown", e => {
    if (!lb.classList.contains("on")) return;
    if (e.key === "Escape") fechar();
    if (e.key === "ArrowLeft") abrir(i - 1);
    if (e.key === "ArrowRight") abrir(i + 1);
  });
}

const f = document.getElementById("form-contato");
if (f) {
  f.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(f);
    const t = `Olá! Conheci o Espaço Recanto Floresta pelo site e gostaria de obter mais informações sobre a realização de um evento.\n\nNome: ${d.get("nome")}\nTelefone: ${d.get("tel")}\nTipo de evento: ${d.get("tipo")}\nMensagem: ${d.get("msg")}`;
    window.open("https://wa.me/5594992872880?text=" + encodeURIComponent(t), "_blank", "noopener");
  });
}