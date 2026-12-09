/* Lista de projetos do site. Para incluir um projeto: crie a pasta img/projetos/<slug>
   com as fotos 01.jpg, 02.jpg... (a 01 é a capa) e acrescente um item aqui.
   Campos opcionais: real (fotos da obra pronta), vertical (fotos em pé, muda o ritmo da galeria),
   credito (ex.: 'Fotos: Fulano'), coautoria (ex.: 'Fulano Arquitetura'). */
const IMG = 'img/';

const PROJETOS = [
  { slug: 'casa-entardecer', nome: 'Casa D | D',tipo: 'Arquitetura e Interiores', uso: 'Residencial', ano: '2026', fotos: 15, foco: '58% 60%',
    texto: 'Volumes claros, madeira e pedra do lado de fora. Por dentro, pé-direito duplo, tons suaves e ambientes que se abrem para o jardim e para a piscina. Nas suítes, cada filho ganhou uma atmosfera própria.' },
  { slug: 'clinica-cnn', nome: 'Clínica CNN', tipo: 'Arquitetura e Interiores', uso: 'Comercial', ano: '2026', fotos: 5, foco: '50% 60%',
    texto: 'Uma fachada recolhida, em tons de pedra clara e madeira, que se ilumina ao fim do dia. Por dentro, recepção acolhedora, luz indireta e mobiliário de formas suaves.' },
  { slug: 'apartamento-areia', nome: 'Apartamento Areia', tipo: 'Interiores', uso: 'Residencial', ano: '2026', fotos: 9, foco: '50% 55%',
    texto: 'Um apartamento alto e luminoso. Tons de areia, curvas suaves e luz embutida nos painéis fazem a sala, a cozinha e a suíte conversarem com a vista da cidade.' },
  { slug: 'cozinha-pedra', nome: 'Cozinha Pedra', tipo: 'Interiores', uso: 'Residencial', ano: '2026', fotos: 5, foco: '50% 55%',
    texto: 'Uma cozinha em Rondônia pensada para reunir: ilha em pedra com mesa de madeira acoplada, marcenaria clara e plantas suspensas sobre a bancada.' },
  { slug: 'suite-de-campo', nome: 'Suíte de Campo', tipo: 'Interiores', uso: 'Residencial', ano: '2026', fotos: 3, foco: '50% 55%',
    texto: 'Uma suíte numa casa de campo. Madeira, linho e luz quente, com a varanda aberta para a paisagem.' },
  { slug: 'apartamento-nogueira', nome: 'Apartamento C | E', tipo: 'Interiores', uso: 'Residencial', ano: '2025', fotos: 14, foco: '50% 58%',
    real: true, vertical: true,
    texto: 'Madeira escura, luz rasante e uma mesa redonda no centro da convivência. Um apartamento pensado para receber, onde cada peça de iluminação desenha o espaço.' },
  { slug: 'casa-jardim', nome: 'Casa A | T', tipo: 'Arquitetura', uso: 'Residencial', ano: '2025', fotos: 4, foco: '50% 60%',
    vertical: true,
    texto: 'Volumes brancos, grandes aberturas e vegetação subindo pela fachada. À noite, a luz desenha as linhas da casa.' },
  { slug: 'apartamento-cc', nome: 'Apartamento C | C', tipo: 'Interiores', uso: 'Residencial', ano: '2025', fotos: 3, foco: '50% 55%',
    texto: 'Salas integradas à varanda, com madeira nas paredes, tons claros e pendentes marcando a mesa de jantar.' },
  { slug: 'clinica-pediatria', nome: 'Clínica de Pediatria', tipo: 'Interiores', uso: 'Comercial', ano: '2025', fotos: 4, foco: '50% 60%',
    texto: 'Uma sala de atendimento infantil em cores suaves, piso lúdico e marcenaria clara: um espaço pensado para a criança se sentir à vontade.' },
  { slug: 'consultorio-medico', nome: 'Consultório Médico', tipo: 'Interiores', uso: 'Comercial', ano: '2025', fotos: 3, foco: '50% 55%',
    texto: 'Um consultório com vista para a cidade: estante em madeira iluminada, poltronas de formas arredondadas e uma mesa que convida à conversa.' }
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

/* seção do Instagram: mosaico de fotos quadradas (img/instagram/01.jpg...) que levam ao perfil.
   Para trocar uma foto, substitua o arquivo; para mudar a quantidade, ajuste FOTOS_INSTAGRAM. */
const PERFIL_INSTAGRAM = 'https://instagram.com/renatadias_arquiteta';
const FOTOS_INSTAGRAM = 6;

function instagram(caixa) {
  if (!caixa) return;
  caixa.innerHTML = Array.from({ length: FOTOS_INSTAGRAM }, (_, i) => `
    <a class="insta-foto" href="${PERFIL_INSTAGRAM}" target="_blank" rel="noopener" aria-label="Ver no Instagram">
      <img src="${IMG}instagram/${String(i + 1).padStart(2, '0')}.jpg" alt="" loading="lazy">
      <span class="insta-veu"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor"/></svg>Ver no Instagram</span>
    </a>`).join('');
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
