// Comportamento do site: tema, som, destaque que desliza e mascote.
// Tudo aqui e opcional: sem JavaScript a pagina continua completa.

const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const ler = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const guardarSessao = (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} };
const lerSessao = (k) => { try { return sessionStorage.getItem(k); } catch (e) { return null; } };

/* ---------- tema ---------- */
function iniciarTema() {
  const botao = document.getElementById('tema');
  if (!botao) return;
  botao.addEventListener('click', () => {
    const raiz = document.documentElement;
    const escuro = raiz.dataset.theme
      ? raiz.dataset.theme === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
    const novo = escuro ? 'light' : 'dark';
    raiz.dataset.theme = novo;
    guardar('tema', novo);
  });
}

/* ---------- som (Web Audio, sem arquivos) ---------- */
let ctx = null;
const somLigado = () => ler('som') !== 'off';

function liberarAudio() {
  try {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
  } catch (e) {}
}

function tom(freqIni, freqFim, dur, volume) {
  if (!ctx || ctx.state !== 'running' || !somLigado()) return;
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const ganho = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freqIni, t);
  osc.frequency.exponentialRampToValueAtTime(freqFim, t + dur);
  ganho.gain.setValueAtTime(volume, t);
  ganho.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(ganho).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}
const pluft = () => tom(520, 780, 0.07, 0.04);
const pop = () => tom(320, 110, 0.1, 0.08);

function iniciarSom() {
  const botao = document.getElementById('som');
  const atualizar = () => {
    const ligado = somLigado();
    botao?.setAttribute('aria-pressed', String(ligado));
    botao?.setAttribute('aria-label', ligado ? 'Som ligado' : 'Som desligado');
  };
  atualizar();
  botao?.addEventListener('click', () => {
    guardar('som', somLigado() ? 'off' : 'on');
    atualizar();
  });
  ['pointerdown', 'keydown', 'touchstart'].forEach((e) => window.addEventListener(e, liberarAudio, { passive: true }));

  const alvo = '.btn, .icon-btn, a.card, .opt, .nav a';
  document.addEventListener('pointerover', (e) => {
    const el = e.target.closest?.(alvo);
    if (el && !el.contains(e.relatedTarget)) pluft();
  });
  document.addEventListener('pointerdown', (e) => {
    if (e.target.closest?.(alvo)) pop();
  });
}

/* ---------- destaque que desliza entre opcoes ---------- */
function iniciarDestaque() {
  document.querySelectorAll('.slide-group').forEach((grupo) => {
    const hl = document.createElement('span');
    hl.className = 'slide-hl';
    hl.setAttribute('aria-hidden', 'true');
    grupo.prepend(hl);
    let atual = null;
    const mostrar = (el) => {
      if (atual === el) return;
      atual?.classList.remove('is-hl');
      atual = el;
      el.classList.add('is-hl');
      grupo.classList.add('has-hl');
      hl.style.width = `${el.offsetWidth}px`;
      hl.style.height = `${el.offsetHeight}px`;
      hl.style.transform = `translate(${el.offsetLeft}px, ${el.offsetTop}px)`;
      hl.style.opacity = '1';
    };
    const esconder = () => {
      atual?.classList.remove('is-hl');
      atual = null;
      grupo.classList.remove('has-hl');
      hl.style.opacity = '0';
    };
    grupo.addEventListener('pointerover', (e) => {
      const el = e.target.closest('.opt');
      if (el && grupo.contains(el) && !el.hidden) mostrar(el);
    });
    grupo.addEventListener('focusin', (e) => {
      const el = e.target.closest('.opt');
      if (el) mostrar(el);
    });
    grupo.addEventListener('pointerleave', esconder);
    grupo.addEventListener('focusout', (e) => {
      if (!grupo.contains(e.relatedTarget)) esconder();
    });
  });
}

/* ---------- mascote ---------- */
const OCIOSO_MS = 20000;
const VELOCIDADE = 60; // px por segundo
const NS = 'http://www.w3.org/2000/svg';

function criarMascote() {
  const raiz = document.createElement('div');
  raiz.className = 'mascote';
  raiz.setAttribute('aria-hidden', 'true');
  raiz.innerHTML = `
    <svg viewBox="0 0 120 140" xmlns="${NS}">
      <g class="inteiro">
        <g class="bracos" opacity="0">
          <line class="fino braco-e" x1="20" y1="55" x2="6" y2="72" />
          <line class="fino braco-d" x1="52" y1="46" x2="72" y2="64" />
        </g>
        <g class="pernas" opacity="0">
          <line class="contorno perna-e" x1="45" y1="100" x2="45" y2="126" />
          <line class="contorno perna-d" x1="75" y1="100" x2="75" y2="126" />
          <line class="fino pe-e" x1="45" y1="126" x2="35" y2="126" />
          <line class="fino pe-d" x1="75" y1="126" x2="65" y2="126" />
        </g>
        <path class="corpo" d="M20 10 L20 100 L100 100 Z" />
        <path class="contorno tri" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" d="M20 10 L20 100 L100 100 Z" />
        <circle class="olho" cx="36" cy="66" r="0" />
        <circle class="olho" cx="52" cy="76" r="0" />
        <path class="fino boca" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" d="M34 88 Q46 98 58 88" />
      </g>
    </svg>`;
  return raiz;
}

const esperar = (anim) => anim.finished.catch(() => {});

function iniciarMascote() {
  if (lerSessao('mascote-apagado') === '1') return;
  let timer = null;
  let vivo = false;
  const linhas = (() => { try { return JSON.parse(document.body.dataset.mascote || '[]'); } catch (e) { return []; } })();

  const zerar = () => {
    if (vivo) return;
    clearTimeout(timer);
    timer = setTimeout(comecar, OCIOSO_MS);
  };
  ['pointermove', 'pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((e) =>
    window.addEventListener(e, zerar, { passive: true })
  );
  zerar();

  async function comecar() {
    if (vivo) return;
    vivo = true;
    const parado = reduce();
    const raiz = criarMascote();
    const escala = window.matchMedia('(max-width: 639px)').matches ? 0.7 : 1;
    raiz.style.scale = String(escala);
    if (parado) raiz.classList.add('parado');
    document.body.append(raiz);

    const q = (s) => raiz.querySelector(s);
    const olhos = raiz.querySelectorAll('.olho');
    const fala = document.createElement('div');
    fala.className = 'fala';
    fala.setAttribute('role', 'status');
    fala.setAttribute('aria-live', 'polite');
    fala.hidden = true;
    document.body.append(fala);

    const borracha = document.createElement('button');
    borracha.type = 'button';
    borracha.className = 'icon-btn borracha';
    borracha.setAttribute('aria-label', 'Apagar o mascote');
    borracha.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 16l9-9 6 6-6 6H8z" /><path d="M8 20h12" /></svg>';
    document.body.append(borracha);

    let largura = 120 * escala;
    let x = 0;
    let dir = 1;
    let rodando = true;
    let intervaloFala = null;
    let rafId = 0;

    const posicionarFala = () => {
      const fx = parado ? window.innerWidth - 84 - largura : x;
      const max = window.innerWidth - fala.offsetWidth - 8;
      fala.style.transform = `translateX(${Math.max(8, Math.min(fx, max))}px)`;
    };
    const falar = (i) => {
      if (!linhas.length) return;
      fala.textContent = linhas[i % linhas.length];
      fala.hidden = false;
      posicionarFala();
    };

    if (parado) {
      q('.corpo').style.fillOpacity = '1';
      q('.tri').style.strokeDashoffset = '0';
      q('.boca').style.strokeDashoffset = '0';
      olhos.forEach((o) => o.setAttribute('r', '5'));
      q('.bracos').setAttribute('opacity', '1');
      q('.pernas').setAttribute('opacity', '1');
      falar(0);
    } else {
      // 1. o contorno e desenhado, 1400ms
      await esperar(q('.tri').animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 1400, fill: 'forwards', easing: 'cubic-bezier(.2,.8,.2,1)' }));
      q('.tri').style.strokeDashoffset = '0';
      q('.corpo').animate([{ fillOpacity: 0 }, { fillOpacity: 1 }], { duration: 200, fill: 'forwards' });
      // 2. olhos, 150ms cada, e boca, 300ms
      for (const o of olhos) {
        await esperar(o.animate([{ r: 0 }, { r: 5 }], { duration: 150, fill: 'forwards', easing: 'cubic-bezier(.3,1.5,.5,1)' }));
      }
      await esperar(q('.boca').animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 300, fill: 'forwards' }));
      q('.bracos').setAttribute('opacity', '1');
      q('.pernas').setAttribute('opacity', '1');
      // 3. acorda, 400ms
      await esperar(q('.inteiro').animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(1.12)' }, { transform: 'scale(1)' }],
        { duration: 400, easing: 'cubic-bezier(.3,1.5,.5,1)', transformOrigin: '50% 100%' }
      ));
      falar(0);
      // 4. sai andando
      const pe = ['.perna-e', '.perna-d'].map(q);
      const bracos = ['.braco-e', '.braco-d'].map(q);
      const quadros = [-14, 0, 14];
      let ultimo = performance.now();
      let tQuadro = 0;
      let quadro = 0;
      const passo = (agora) => {
        if (!rodando) return;
        const dt = Math.min((agora - ultimo) / 1000, 0.1);
        ultimo = agora;
        x += dir * VELOCIDADE * dt;
        const max = window.innerWidth - largura;
        if (x > max) { x = max; dir = -1; }
        if (x < 0) { x = 0; dir = 1; }
        raiz.style.transform = `translateX(${x}px) scaleX(${dir})`;
        tQuadro += dt * 1000;
        if (tQuadro >= 180) {
          tQuadro = 0;
          quadro = (quadro + 1) % 3;
          const a = quadros[quadro];
          pe[0].style.transform = `rotate(${a}deg)`;
          pe[1].style.transform = `rotate(${-a}deg)`;
          bracos[0].style.transform = `rotate(${-a}deg)`;
          bracos[1].style.transform = `rotate(${a}deg)`;
        }
        posicionarFala();
        rafId = requestAnimationFrame(passo);
      };
      pe.concat(bracos).forEach((l) => { l.style.transformBox = 'fill-box'; l.style.transformOrigin = '50% 0%'; });
      rafId = requestAnimationFrame(passo);
    }

    // 5. uma sugestao por vez, trocando a cada 8000ms
    if (linhas.length > 1) {
      let i = 0;
      intervaloFala = setInterval(() => falar(++i), 8000);
    }

    // borracha: varre o mascote em 600ms, ele sai e nao volta nesta sessao
    borracha.addEventListener('click', async () => {
      rodando = false;
      cancelAnimationFrame(rafId);
      clearInterval(intervaloFala);
      guardarSessao('mascote-apagado', '1');
      fala.hidden = true;
      if (!parado) {
        const caixa = raiz.getBoundingClientRect();
        const varre = document.createElement('div');
        varre.className = 'borracha-varre';
        varre.style.top = `${caixa.top + caixa.height / 2 - 28}px`;
        varre.style.left = `${caixa.left}px`;
        document.body.append(varre);
        raiz.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 0 100%)' }], { duration: 600, fill: 'forwards', easing: 'linear' });
        await esperar(varre.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${caixa.width}px)` }], { duration: 600, fill: 'forwards', easing: 'linear' }));
        varre.remove();
      }
      raiz.remove();
      fala.remove();
      borracha.remove();
    });
  }
}

iniciarTema();
iniciarSom();
iniciarDestaque();
iniciarMascote();
