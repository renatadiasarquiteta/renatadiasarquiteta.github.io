/* Lista de projetos do site. Para incluir um projeto: crie a pasta img/projetos/<slug>
   com as fotos 01.jpg, 02.jpg... (a 01 é a capa) e acrescente um item aqui. */
const IMG = 'img/';

const PROJETOS = [
  { slug: 'casa-ripada', nome: 'Casa Ripada', tipo: 'Arquitetura', uso: 'Residencial', ano: '2025', fotos: 3, foco: '50% 58%',
    texto: 'Uma fachada de madeira que se revela aos poucos. O ripado filtra a luz e guarda a privacidade da casa, e a pérgola desenha sombra sobre a chegada.' },
  { slug: 'apartamento-nogueira', nome: 'Apartamento Nogueira', tipo: 'Interiores', uso: 'Residencial', ano: '2025', fotos: 6, foco: '50% 62%',
    texto: 'Madeira escura, tons claros e uma grande mesa redonda no centro da convivência. Um apartamento pensado para receber.' },
  { slug: 'casa-ambar', nome: 'Casa Âmbar', tipo: 'Interiores', uso: 'Residencial', ano: '2025', fotos: 6, foco: '50% 55%',
    texto: 'Madeira clara do piso ao teto, luz natural e cantos desenhados para cada pessoa da família.' },
  { slug: 'casa-jardim', nome: 'Casa Jardim', tipo: 'Arquitetura', uso: 'Residencial', ano: '2025', fotos: 5, foco: '50% 42%',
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

const SIMBOLO = '<svg viewBox="0 0 311 198" fill="none" stroke="currentColor" stroke-width="6" aria-hidden="true"><path d="M4 4 L158 102 L4 194 Z"/><path d="M4 105 L156 193 L307 102 L156 12 L156 82"/></svg>';
