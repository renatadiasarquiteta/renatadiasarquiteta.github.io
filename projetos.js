/* Lista de projetos do site. Para incluir um projeto: crie a pasta img/projetos/<slug>
   com as fotos 01.jpg, 02.jpg... (a 01 é a capa) e acrescente um item aqui.
   Campos opcionais: real (fotos da obra pronta), vertical (fotos em pé, muda o ritmo da galeria),
   credito (ex.: 'Fotos: Fulano'), coautoria (ex.: 'Fulano Arquitetura'). */
const IMG = 'img/';

const PROJETOS = [
  { slug: 'casa-entardecer', nome: 'Casa D&D', tipo: 'Arquitetura e Interiores', uso: 'Residencial', ano: '2026', fotos: 15, foco: '58% 60%',
    texto: 'Volumes claros, madeira e pedra do lado de fora. Por dentro, pé-direito duplo, tons suaves e ambientes que se abrem para o jardim e para a piscina. Nas suítes, cada filho ganhou uma atmosfera própria.' },
  { slug: 'apartamento-areia', nome: 'Apartamento Areia', tipo: 'Interiores', uso: 'Residencial', ano: '2026', fotos: 9, foco: '50% 55%',
    texto: 'Um apartamento alto e luminoso. Tons de areia, curvas suaves e luz embutida nos painéis fazem a sala, a cozinha e a suíte conversarem com a vista da cidade.' },
  { slug: 'cozinha-pedra', nome: 'Cozinha Pedra', tipo: 'Interiores', uso: 'Residencial', ano: '2026', fotos: 5, foco: '50% 55%',
    texto: 'Uma cozinha em Rondônia pensada para reunir: ilha em pedra com mesa de madeira acoplada, marcenaria clara e plantas suspensas sobre a bancada.' },
  { slug: 'suite-de-campo', nome: 'Suíte de Campo', tipo: 'Interiores', uso: 'Residencial', ano: '2026', fotos: 3, foco: '50% 55%',
    texto: 'Uma suíte numa casa de campo. Madeira, linho e luz quente, com a varanda aberta para a paisagem.' },
  { slug: 'casa-ripada', nome: 'Casa H&T', tipo: 'Arquitetura', uso: 'Residencial', ano: '2025', fotos: 3, foco: '50% 58%',
    texto: 'Uma fachada de madeira que se revela aos poucos. O ripado filtra a luz e guarda a privacidade da casa, e a pérgola desenha sombra sobre a chegada.' },
  { slug: 'apartamento-nogueira', nome: 'Apartamento Nogueira', tipo: 'Interiores', uso: 'Residencial', ano: '2025', fotos: 14, foco: '50% 58%',
    real: true, vertical: true,
    texto: 'Madeira escura, luz rasante e uma mesa redonda no centro da convivência. Um apartamento pensado para receber, onde cada peça de iluminação desenha o espaço.' },
  { slug: 'casa-ambar', nome: 'Casa A&G', tipo: 'Interiores', uso: 'Residencial', ano: '2025', fotos: 6, foco: '50% 55%',
    texto: 'Madeira clara do piso ao teto, luz natural e cantos desenhados para cada pessoa da família.' },
  { slug: 'casa-jardim', nome: 'Casa A&T', tipo: 'Arquitetura', uso: 'Residencial', ano: '2025', fotos: 5, foco: '50% 42%',
    texto: 'Volumes brancos, vidro e vegetação. A casa se abre para jardins laterais e para um deck de madeira nos fundos.' },
  { slug: 'consultorio-sereno', nome: 'Consultório Sereno', tipo: 'Interiores', uso: 'Comercial', ano: '2025', fotos: 5, foco: '50% 60%',
    texto: 'Um consultório de saúde mental em tons suaves, madeira e formas arredondadas, para acolher com calma.' },
  { slug: 'loja-e-clinica', nome: 'Loja e Clínica', tipo: 'Interiores', uso: 'Comercial', ano: '2025', fotos: 4, foco: '50% 50%',
    texto: 'Loja de calçados e espaço de cuidado com os pés no mesmo endereço, organizados por uma estrutura leve e clara.' }
];

const foto = (p, n) => `${IMG}projetos/${p.slug}/${String(n).padStart(2, '0')}.jpg`;
const linkProjeto = p => `projeto.html?p=${p.slug}`;

/* topo: claro sobre a imagem de abertura, sólido depois dela */
function topoFixo(abertura) {
  const topo = document.querySelector('.topo');
  const ajusta = () => topo.classList.toggle('solido', window.scrollY > abertura.offsetHeight - 90);
  ajusta();
  window.addEventListener('scroll', ajusta, { passive: true });
}

/* elementos que surgem ao rolar */
function surgir() {
  const els = document.querySelectorAll('.surge');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('visto')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -12% 0px' });
  els.forEach(e => io.observe(e));
}

/* faixas em preto e branco que ganham cor: no celular, a que passa pelo meio da tela */
function faixasVivas() {
  if (!matchMedia('(hover: none)').matches || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('viva', e.isIntersecting)),
    { rootMargin: '-40% 0px -40% 0px' });
  document.querySelectorAll('.faixa').forEach(f => io.observe(f));
}

/* botão flutuante de WhatsApp: aparece depois da abertura e some na seção de contato */
const WHATS = '5583993633414';
function botaoWhats(mensagem, abertura) {
  const a = document.createElement('a');
  a.className = 'whats';
  a.href = `https://wa.me/${WHATS}?text=${encodeURIComponent(mensagem)}`;
  a.target = '_blank'; a.rel = 'noopener';
  a.setAttribute('aria-label', 'Conversar pelo WhatsApp');
  a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2a8.8 8.8 0 0 0-7.6 13.2L3.2 20.8l4.5-1.2A8.8 8.8 0 1 0 12 3.2z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><path d="M9.2 7.6c.3 0 .5 0 .7.5l.7 1.7c.1.2 0 .5-.1.7l-.5.6c-.1.2-.2.3 0 .6.4.8 1 1.5 1.7 2.1.6.5 1.2.8 1.6 1 .2.1.4.1.5-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.4.2.4.4.1.5-.2 1.2-.6 1.5-.5.4-1.2.6-1.9.4-1.1-.2-2.5-.8-3.8-2-1.4-1.3-2.3-2.8-2.5-3.9-.1-.8.2-1.6.8-2.2.2-.2.4-.3.6-.3z" fill="currentColor"/></svg><span>Fale comigo</span>';
  document.body.appendChild(a);
  let noContato = false;
  const ajusta = () => a.classList.toggle('mostra', window.scrollY > abertura.offsetHeight * 0.6 && !noContato);
  const contato = document.getElementById('contato') || document.querySelector('footer');
  if (contato && 'IntersectionObserver' in window)
    new IntersectionObserver(es => { noContato = es[0].isIntersecting; ajusta(); }, { rootMargin: '0px 0px -25% 0px' }).observe(contato);
  ajusta();
  window.addEventListener('scroll', ajusta, { passive: true });
}

/* Publicações do Instagram mostradas no site: o código de cada uma é o trecho do link
   instagram.com/p/<código>/ (no app: "..." > "Copiar link"). Para trocar, basta editar esta lista. */
const POSTS_INSTAGRAM = ['DdENj-hgNty', 'DgfVgacxMyV', 'DgNy_SfzlU0', 'DgLQHz-GBYO', 'DgGXf3bTwSY', 'Df7VpVlRwQY'];

/* seção do Instagram: usa o código oficial de incorporação, carregado só quando a seção se aproxima */
function instagram(caixa) {
  if (!caixa) return;
  caixa.innerHTML = POSTS_INSTAGRAM.map(c => `
    <div class="insta-post"><blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/p/${c}/?utm_source=ig_embed&amp;utm_campaign=loading" data-instgrm-version="14">
      <a href="https://www.instagram.com/p/${c}/" target="_blank" rel="noopener">Ver esta publicação no Instagram</a>
    </blockquote></div>`).join('');
  let carregou = false;
  const carrega = () => {
    if (carregou) return; carregou = true;
    if (window.instgrm) { window.instgrm.Embeds.process(); return; }
    const s = document.createElement('script'); s.async = true; s.src = 'https://www.instagram.com/embed.js';
    document.body.appendChild(s);
  };
  if (!('IntersectionObserver' in window)) { carrega(); return; }
  const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); carrega(); } }, { rootMargin: '900px 0px' });
  io.observe(caixa);
}

/* menu do celular:botão "Menu" no topo, que abre uma tela com os links */
function menuCelular() {
  const topo = document.querySelector('.topo');
  const links = [...topo.querySelectorAll('nav a')].map(a => `<a href="${a.getAttribute('href')}">${a.textContent}</a>`).join('');
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'abre-menu'; btn.textContent = 'Menu'; btn.setAttribute('aria-expanded', 'false');
  topo.appendChild(btn);
  const m = document.createElement('div');
  m.className = 'menu-cel'; m.setAttribute('aria-hidden', 'true');
  m.innerHTML = `<div class="topo-menu"><a class="marca" href="${topo.querySelector('.marca').getAttribute('href')}" aria-label="Renata Dias, início">${SIMBOLO}<span>RENATA DIAS</span></a><button type="button" class="abre-menu fecha">Fechar</button></div>
    <nav>${links}</nav>
    <div class="rodape-menu"><a href="https://wa.me/${WHATS}" target="_blank" rel="noopener">WhatsApp</a><a href="https://instagram.com/renatadias_arquiteta" target="_blank" rel="noopener">Instagram</a></div>`;
  document.body.appendChild(m);
  const abre = v => {
    m.classList.toggle('aberto', v); document.body.classList.toggle('menu-aberto', v);
    btn.setAttribute('aria-expanded', String(v)); m.setAttribute('aria-hidden', String(!v));
  };
  btn.addEventListener('click', () => abre(true));
  m.querySelector('.fecha').addEventListener('click', () => abre(false));
  m.querySelectorAll('nav a, .marca').forEach(a => a.addEventListener('click', e => {
    abre(false);
    /* link para uma seção da mesma página: fecha o menu e só então rola até ela */
    const h = a.getAttribute('href'), alvo = h.startsWith('#') ? document.querySelector(h) : null;
    if (alvo) {
      e.preventDefault(); history.replaceState(null, '', h);
      const raiz = document.documentElement; raiz.style.scrollBehavior = 'auto';
      alvo.scrollIntoView(); raiz.style.scrollBehavior = '';
    }
  }));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') abre(false); });
}

const SIMBOLO = '<svg viewBox="0 0 311 198" fill="none" stroke="currentColor" stroke-width="6" aria-hidden="true"><path d="M4 4 L158 102 L4 194 Z"/><path d="M4 105 L156 193 L307 102 L156 12 L156 82"/></svg>';
