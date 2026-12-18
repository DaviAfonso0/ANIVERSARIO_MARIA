import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Heart, Sparkles, Gift, Music2, ArrowDown, Stars } from "lucide-react";
import "./style.css";

const wishes = [
  "Que a vida continue te presenteando com motivos para sorrir.",
  "Que nunca faltem sonhos bonitos, coragem para realizá-los e pessoas que torçam por você.",
  "E que você nunca se esqueça do quanto é especial."
];

const elogios = [
  "Seu sorriso muda o clima de qualquer lugar.",
  "Você tem um jeito de cuidar que ninguém ensina.",
  "Conversar com você faz o tempo passar sem avisar.",
  "Você é mais forte do que costuma admitir.",
  "Sua risada é daquelas que dá vontade de ouvir de novo.",
  "Você deixa as coisas simples com cara de especiais.",
  "Tem gente bonita, e tem você, que é bonita até no jeito de ser.",
  "O mundo fica mais gentil com você nele."
];

const cartas = [
  ["Seu olhar", "Ele diz muita coisa antes de você falar qualquer palavra."],
  ["Seu coração", "Grande, sincero e cheio de espaço para quem você ama."],
  ["Sua presença", "Basta você chegar para o dia melhorar."],
  ["Seu jeito", "Único. Não existe cópia, e ainda bem."]
];

function burst(x, y, total = 28) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cores = ["#ff94b4", "#ffc2a8", "#b79ce8", "#c92f68"];
  for (let i = 0; i < total; i++) {
    const p = document.createElement("i");
    p.className = "petal";
    Object.assign(p.style, { left: `${x}px`, top: `${y}px`, background: cores[i % 4] });
    document.body.appendChild(p);
    const a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 150;
    p.animate(
      [{ transform: "translate(0,0) rotate(0)", opacity: 1 },
       { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d + 90}px) rotate(${Math.random() * 540}deg)`, opacity: 0 }],
      { duration: 1100 + Math.random() * 700, easing: "cubic-bezier(.15,.7,.4,1)" }
    ).onfinish = () => p.remove();
  }
}

function Elogios() {
  const [n, setN] = useState(0);
  const fim = n > elogios.length;
  return (
    <section className="section-pad extra reveal">
      <h2 className="section-title">Um pote cheio de <em>verdades</em></h2>
      <p className="elogio" key={n} aria-live="polite">
        {n === 0 ? "Toque no botão e tire um elogio." : fim ? "O pote acabou, mas o que eu admiro em você não." : elogios[n - 1]}
      </p>
      <button className="primary-button" onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        burst(r.left + r.width / 2, r.top, 18);
        setN(fim ? 1 : n + 1);
      }}>{n === 0 ? "Tirar um elogio" : fim ? "Ler de novo" : "Tirar outro"} <Sparkles size={16} /></button>
    </section>
  );
}

function Cartas() {
  const [viradas, setViradas] = useState({});
  return (
    <section className="section-pad extra reveal">
      <h2 className="section-title">Coisas em você que <em>eu reparo</em></h2>
      <div className="flip-grid">
        {cartas.map(([frente, verso], i) => (
          <button key={frente} className={`flip ${viradas[i] ? "on" : ""}`} aria-pressed={!!viradas[i]}
            onClick={() => setViradas({ ...viradas, [i]: !viradas[i] })}>
            <span className="face" aria-hidden={!!viradas[i]}><Heart size={22} />{frente}<small>toque para virar</small></span>
            <span className="face back" aria-hidden={!viradas[i]}>{verso}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function Abraco() {
  const [p, setP] = useState(0);
  const timer = useRef();
  const botao = useRef();
  const stop = () => { clearInterval(timer.current); setP((v) => (v >= 100 ? 100 : 0)); };
  const start = () => {
    if (p >= 100) return;
    clearInterval(timer.current);
    let v = 0;
    timer.current = setInterval(() => {
      v += 2;
      setP(v);
      if (v >= 100) {
        clearInterval(timer.current);
        const r = botao.current.getBoundingClientRect();
        burst(r.left + r.width / 2, r.top + r.height / 2, 70);
      }
    }, 40);
  };
  useEffect(() => () => clearInterval(timer.current), []);
  return (
    <section className="section-pad extra reveal">
      <h2 className="section-title">Segure meu <em>coração</em></h2>
      <button ref={botao} className="hold" style={{ "--p": `${p}%` }} aria-label="Segure para receber um abraço"
        onPointerDown={start} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop}
        onKeyDown={(e) => { if (!e.repeat && (e.key === " " || e.key === "Enter")) start(); }}
        onKeyUp={stop} onContextMenu={(e) => e.preventDefault()}>
        <Heart size={58} fill="currentColor" />
      </button>
      <p className="elogio" aria-live="polite">
        {p >= 100 ? "Esse é o meu abraço.Eu te amo muito meu amor!" : "Aperte e não solte até encher."}
      </p>
    </section>
  );
}

const voam = Array.from({ length: 6 }, (_, i) => ({ top: 8 + i * 15, dur: 13 + i * 2.5, delay: -i * 4 }));
const caem = Array.from({ length: 16 }, (_, i) => ({ left: (i * 37) % 100, dur: 9 + (i % 5) * 2, delay: -i * 1.3 }));

function Cenario() {
  useEffect(() => {
    const toque = (e) => { if (!e.target.closest("button")) burst(e.clientX, e.clientY, 8); };
    window.addEventListener("click", toque);
    return () => window.removeEventListener("click", toque);
  }, []);
  return (
    <div className="cenario" aria-hidden="true">
      {caem.map((p, i) => <i key={i} className="cai" style={{ left: `${p.left}%`, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s` }} />)}
      {voam.map((b, i) => (
        <span key={i} className="borboleta" style={{ top: `${b.top}%`, animationDuration: `${b.dur}s`, animationDelay: `${b.delay}s` }}>
          <b /><b />
        </span>
      ))}
    </div>
  );
}

function App() {
  const [opened, setOpened] = useState(false);
  const [giftOpened, setGiftOpened] = useState(false);
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const makeHeart = () => {
      const id = `${Date.now()}-${Math.random()}`;
      setHearts((old) => [...old.slice(-18), {
        id, left: Math.random() * 100, delay: Math.random() * 2,
        duration: 7 + Math.random() * 7, size: 10 + Math.random() * 17
      }]);
    };
    const timer = setInterval(makeHeart, 850);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    }, { threshold: 0.16 });
    document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));
    return () => reveal.disconnect();
  }, [opened]);

  return (
    <main>
      <div className="grain" />
      <Cenario />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="floating-hearts" aria-hidden="true">
        {hearts.map((h) => <Heart key={h.id} className="float-heart" fill="currentColor"
          style={{ left: `${h.left}%`, animationDelay: `${h.delay}s`, animationDuration: `${h.duration}s`, width: h.size, height: h.size }} />)}
      </div>

      <section className="hero" id="inicio">
        <div className="baloes" aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="topline"><span /> UMA SURPRESA FEITA COM CARINHO <span /></div>
        <div className="hero-orbit"><div className="orbit orbit-a" /><div className="orbit orbit-b" />
          <div className="hero-heart"><Heart fill="currentColor" strokeWidth={1} /></div>
          <span className="spark s1">✦</span><span className="spark s2">✧</span><span className="spark s3">✦</span>
        </div>
        <p className="eyebrow">Hoje é um dia especial</p>
        <h1>Feliz aniversário,<br /><em className="nome" aria-label="Maria. ">{[..."Meu Amor!"].map((l, i) => <span key={i} aria-hidden="true" style={{ animationDelay: `${.3 + i * .12}s` }}>{l}</span>)}</em></h1>
        <p className="hero-copy">Hoje o mundo ganhou mais um motivo para ser bonito: <br className="desktop" />é o dia de celebrar você.</p>
        <button className="primary-button" onClick={() => { setOpened(true); document.getElementById("mensagem")?.scrollIntoView({ behavior: "smooth" }); }}>
          {opened ? "Continue a surpresa" : "Tenho algo para te dizer"} <Heart size={16} fill="currentColor" />
        </button>
        <div className="scroll-hint"><ArrowDown size={15} /> <span>DESLIZE COM CALMA</span></div>
      </section>

      <section className="message-section section-pad" id="mensagem">
        <div className="section-kicker reveal"><Sparkles size={15} /> UM CARINHO EM FORMA DE PALAVRAS</div>
        <div className="message-card reveal">
          <div className="quote-mark">“</div>
          <h2>Maria, <em>meu amor,</em></h2>
          <p>Eu queria que seu aniversário tivesse algo além de um simples “parabéns”. Queria te lembrar, de um jeito especial, que você merece coisas lindas — hoje e em todos os dias.</p>
          <p>Que seu novo ciclo seja leve, cheio de paz, conquistas inesperadas, abraços sinceros e momentos que façam seu coração sorrir. Que você continue sendo essa pessoa que tem um jeito único de tornar tudo um pouquinho mais especial.</p>
          <p>Talvez eu não consiga colocar em palavras tudo o que gostaria, mas espero que consiga sentir o carinho que existe em cada detalhe desta surpresa.</p>
          <div className="signature">Com carinho, <span>alguém que torce muito por você. ♡</span></div>
        </div>
      </section>

      <section className="wishes-section section-pad">
        <div className="section-kicker reveal"><Stars size={15} /> PARA O SEU NOVO CICLO</div>
        <h2 className="section-title reveal">Que a vida te <em>surpreenda</em><br />com coisas maravilhosas.</h2>
        <div className="wish-grid">
          {wishes.map((wish, i) => (
            <article className="wish-card reveal" key={wish}>
              <div className="wish-number">0{i + 1}</div>
              <div className="wish-icon"><Sparkles size={18} /></div>
              <p>{wish}</p>
            </article>
          ))}
        </div>
      </section>

      <Elogios />
      <Cartas />
      <Abraco />

      <section className="final-note section-pad">
        <div className="final-glow" />
        <div className="section-kicker reveal"><Heart size={14} fill="currentColor" /> E AINDA TEM MAIS UMA COISINHA</div>
        <h2 className="reveal">Porque você merece<br /><em>um mimo também.</em></h2>
        <p className="final-copy reveal">Eu sei que você já sabe qual é o presente… mas uma surpresa dessas precisava de uma revelação à altura.</p>
        <div className="gift-wrap reveal">
          <div className={`gift-box ${giftOpened ? "gift-open" : ""}`}>
            <div className="gift-lid"><div className="ribbon" /></div>
            <div className="gift-body"><div className="ribbon vertical" /><Heart fill="currentColor" size={22} /></div>
            <div className="gift-sparkles">✦　✧　✦</div>
          </div>
          <button className="gift-button" onClick={(e) => { if (!giftOpened) { const r = e.currentTarget.getBoundingClientRect(); burst(r.left + r.width / 2, r.top - 80, 60); } setGiftOpened(!giftOpened); }}>
            {giftOpened ? "Fechar surpresa" : "Toque para revelar"} <Gift size={17} />
          </button>
          {giftOpened && <div className="gift-reveal">
            <div className="gift-icon"><Music2 size={26} /></div>
            <span>SEU PRESENTE É…</span>
            <h3>Um fone de ouvido! 🎧</h3>
            <p>Para acompanhar suas músicas favoritas, seus momentos e deixar seus dias ainda mais especiais.</p>
            <small>Espero que você goste, meu amor. ♡</small>
          </div>}
        </div>
      </section>

      <footer>
        <div className="footer-heart"><Heart fill="currentColor" size={17} /></div>
        <p>Feito especialmente para você, Maria.</p>
        <span>Com carinho, hoje e sempre. ✨</span>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);