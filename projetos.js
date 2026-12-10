/* Lista de projetos do site. Para incluir um projeto: crie a pasta img/projetos/<slug>
   com as fotos 01.jpg, 02.jpg... (a 01 é a capa) e acrescente um item aqui.
   Campos de cada projeto:
   - frase: a ideia do projeto em uma frase (aparece grande, logo depois da capa)
   - texto: um ou dois parágrafos sobre o projeto
   - materiais: pares [material, onde foi usado]
   - capitulos: os ambientes, na ordem da página. Cada um tem t (título), nota (o comentário),
     f (os números dos arquivos de foto) e l (a montagem das linhas, uma letra por linha):
       L = larga, de ponta a ponta · A = ampla, dentro das margens · D = dupla, lado a lado
       T = trio · E / R = meia, à esquerda / à direita
   - leg: a legenda de cada foto, pelo número do arquivo
   Opcionais: real (fotos da obra pronta), vertical (fotos em pé), local, area,
   credito (ex.: 'Fotos: Fulano'), coautoria (ex.: 'Fulano Arquitetura'). */
const IMG = 'img/';

const PROJETOS = [
  { slug: 'casa-entardecer', nome: 'Casa D | D', tipo: 'Arquitetura e Interiores', uso: 'Residencial', ano: '2026', fotos: 15, foco: '58% 60%',
    frase: 'Uma casa reservada para a rua e inteiramente aberta para o jardim.',
    texto: ['A fachada combina três materiais, cada um com seu papel: o volume branco suspenso protege, a madeira acolhe quem chega e a pedra assenta a casa no terreno. Ao entardecer, a luz embutida revela cada plano.',
            'No térreo, o pé-direito duplo reúne estar, jantar e cozinha num único espaço, com vidro de ponta a ponta voltado para a piscina e o jardim tropical. No andar de cima, cada quarto foi desenhado para quem vive nele.'],
    materiais: [['Madeira', 'fachada, painéis e forro da varanda'], ['Pedra', 'base da fachada e churrasqueira'],
                ['Veludo', 'sofá do estar'], ['Palha', 'pendente da área gourmet'], ['Vidro fumê', 'closet']],
    capitulos: [
      { t: 'Fachada', f: [15], l: 'L',
        nota: 'Volumes sobrepostos e uma marquise de madeira que recebe quem chega. A escada de entrada se ilumina degrau a degrau.' },
      { t: 'Estar e jantar', f: [2, 3, 4], l: 'L D',
        nota: 'O pé-direito duplo dá escala ao estar, e a escada de degraus soltos parece flutuar. O sofá curvo em veludo verde traz o jardim para dentro.' },
      { t: 'Cozinha', f: [5, 6], l: 'D',
        nota: 'Uma ilha generosa para cozinhar e conversar ao mesmo tempo, com adega embutida e vista para a piscina.' },
      { t: 'Área gourmet', f: [7, 8], l: 'D',
        nota: 'A casa continua do lado de fora: forro de madeira, mesa redonda e churrasqueira, entre a piscina e o jardim.' },
      { t: 'Suíte do casal', f: [9, 10], l: 'L R',
        nota: 'Madeira, linho e luz indireta para um quarto que convida a ficar. A cabeceira estofada e o canto de leitura completam o descanso.' },
      { t: 'Quartos dos filhos', f: [11, 12, 13, 14], l: 'D D',
        nota: 'Dois quartos, duas personalidades: tons rosados e texturas delicadas em um; cinza, vidro fumê e luz pontual no outro.' }
    ],
    leg: { 15: 'A fachada ao anoitecer, com a garagem sob o volume superior.', 2: 'O estar sob o pé-direito duplo, aberto para o jardim.',
           3: 'Estante de madeira com nichos iluminados, que abriga também o bar.', 4: 'A mesa de jantar, de formas orgânicas, sob pendentes de luz difusa.',
           5: 'A ilha com banquetas e, ao fundo, o painel de madeira com uma peça escultórica.', 6: 'A adega embutida na ilha, voltada para a piscina.',
           7: 'A mesa sob o pendente de palha, ao lado da piscina.', 8: 'A churrasqueira em pedra escura, emoldurada pela vegetação.',
           9: 'A suíte aberta para a vegetação.', 10: 'Treliça de madeira com luz por trás, ao lado da cama.',
           11: 'Cabeceira curva em rosa antigo e cortinas até o chão.', 12: 'Penteadeira com espelho iluminado, integrada à marcenaria.',
           13: 'Closet em vidro fumê com prateleiras iluminadas.', 14: 'Bancada de estudo e TV alinhadas na mesma marcenaria.' } },

  { slug: 'clinica-cnn', nome: 'Clínica CNN', tipo: 'Arquitetura e Interiores', uso: 'Comercial', ano: '2026', fotos: 5, foco: '50% 60%',
    frase: 'Uma clínica que acolhe antes mesmo da consulta.',
    texto: ['A fachada recua da rua em volumes de textura mineral, com um cilindro marcando a esquina e painéis de madeira nas laterais. As árvores da calçada entram na composição e dão sombra à entrada.',
            'Na recepção, a madeira, a luz indireta e os estofados de formas arredondadas afastam a imagem fria de consultório. A mesma linguagem segue pela circulação até as salas de atendimento.'],
    materiais: [['Revestimento mineral', 'volumes da fachada'], ['Madeira', 'painéis da fachada e da recepção'],
                ['Pedra clara', 'balcão da recepção']],
    capitulos: [
      { t: 'Fachada', f: [2, 5], l: 'L R',
        nota: 'De dia, a sombra das árvores desenha a fachada. À noite, a luz embutida nas bordas dos volumes conduz até a porta.' },
      { t: 'Recepção e circulação', f: [3, 4], l: 'A A',
        nota: 'Uma espera que acalma em vez de apressar, com assentos macios, madeira e uma luz que não ofusca.' }
    ],
    leg: { 2: 'A fachada à luz do dia.', 5: 'A entrada, recuada entre os volumes, com o nome discreto na parede.',
           3: 'A recepção, com balcão em pedra clara e luz indireta no forro.', 4: 'O corredor das salas, com painéis de madeira e um círculo de luz no teto.' } },

  { slug: 'apartamento-areia', nome: 'Apartamento Areia', tipo: 'Interiores', uso: 'Residencial', ano: '2026', fotos: 9, foco: '50% 55%',
    frase: 'Um apartamento alto, claro como areia, com o mar no horizonte.',
    texto: ['A paleta vai do off-white ao bege e deixa a luz e a vista como protagonistas. Curvas nas quinas, nos móveis e nos nichos tornam a circulação mais macia.',
            'A marcenaria organiza tudo sem pesar: cristaleiras iluminadas, painéis frisados e portas em arco guardam o dia a dia e revelam o que merece ser visto.'],
    materiais: [['Laca off-white', 'marcenaria e painéis frisados'], ['Pedra bege', 'painel da TV e bancadas'],
                ['Bouclé', 'sofá e poltronas'], ['Metal dourado', 'base da mesa e molduras dos espelhos']],
    capitulos: [
      { t: 'Estar e jantar', f: [3, 2, 4], l: 'L D',
        nota: 'Sala, jantar e cozinha num só ambiente, organizados por uma coluna arredondada e por uma mesa de base escultórica.' },
      { t: 'Cozinha', f: [5, 6], l: 'D',
        nota: 'Aberta para a sala, a cozinha repete os tons claros e resolve a área de serviço na mesma linha de armários.' },
      { t: 'Quartos', f: [7, 9, 8], l: 'L D',
        nota: 'Cabeceiras estofadas, espelhos redondos iluminados e cortinas leves que filtram a luz da manhã.' }
    ],
    leg: { 3: 'A mesa de jantar sob o pendente linear, com a cidade ao fundo.', 2: 'O painel da TV em pedra, com nicho iluminado.',
           4: 'Cristaleira iluminada e cantinho do café, integrados à marcenaria.', 5: 'Da cozinha, a vista atravessa o estar até o mar.',
           6: 'Armários com portas de vidro iluminadas e lavanderia integrada.', 7: 'Espelhos redondos de moldura dourada ao lado da cama.',
           9: 'A cama em um nicho curvo com luz indireta, entre armários com portas em arco.', 8: 'Cabeceira estofada e cortinas em voil.' } },

  { slug: 'cozinha-pedra', nome: 'Cozinha Pedra', tipo: 'Interiores', uso: 'Residencial', ano: '2026', fotos: 5, foco: '50% 55%', local: 'Rondônia',
    frase: 'Uma cozinha para reunir: cozinhar, servir e sentar à mesa no mesmo lugar.',
    texto: ['O centro do projeto é a ilha em pedra, com uma mesa de madeira encaixada nela. Quem cozinha conversa com quem está à mesa, e a cozinha passa a ser também a sala de jantar do dia a dia.',
            'Ao redor, a marcenaria clara guarda tudo, os nichos de madeira no alto recebem cestos e livros, e uma estrutura suspensa leva luz e plantas para cima da ilha.'],
    materiais: [['Pedra cinza', 'ilha e bancadas'], ['Madeira', 'mesa e nichos superiores'], ['Laca clara', 'armários']],
    capitulos: [
      { t: 'A ilha e a mesa', f: [2, 3], l: 'L A',
        nota: 'A pedra forma um bloco maciço; a mesa de cantos arredondados nasce dele como uma extensão.' },
      { t: 'Detalhes', f: [4, 5], l: 'D',
        nota: 'Eletros embutidos, nichos abertos e luz natural que entra pelo vidro e se espalha pelos tons claros.' }
    ],
    leg: { 2: 'A ilha em pedra com a mesa de madeira acoplada.', 3: 'A bancada de trabalho, alinhada à ilha.',
           4: 'A estrutura suspensa com plantas e luz sobre a ilha.', 5: 'Nichos para a cafeteira e os objetos do dia a dia, ao lado da mesa.' } },

  { slug: 'suite-de-campo', nome: 'Suíte de Campo', tipo: 'Interiores', uso: 'Residencial', ano: '2026', fotos: 3, foco: '50% 55%',
    frase: 'Uma suíte para desacelerar, com a paisagem entrando pela varanda.',
    texto: ['A parede da cama é um painel contínuo de madeira e textura, com luz escondida que aquece o quarto à noite. Na parede oposta, uma estante de montantes de madeira recebe a TV, os livros e as plantas.',
            'Poltronas arredondadas, criados-mudos de cantos suaves e tapetes sobrepostos completam um ambiente sem excessos, feito para descansar.'],
    materiais: [['Madeira', 'painel da cama e estante'], ['Linho', 'roupa de cama e cortinas'],
                ['Textura mineral', 'paredes'], ['Palha', 'luminárias']],
    capitulos: [
      { t: 'O quarto', f: [2, 3], l: 'L A',
        nota: 'A estante percorre a parede inteira, com luz em cada prateleira e plantas que descem do alto.' }
    ],
    leg: { 2: 'A estante de madeira, com plantas pendentes e luz em cada prateleira.', 3: 'O canto de leitura junto à estante.' } },

  { slug: 'apartamento-nogueira', nome: 'Apartamento C | E', tipo: 'Interiores', uso: 'Residencial', ano: '2025', fotos: 14, foco: '50% 58%',
    real: true, vertical: true,
    frase: 'Um apartamento em tons profundos, em que a luz desenha cada canto.',
    texto: ['A madeira escura nas paredes e os painéis ripados criam um fundo de aconchego. Sobre ele, a iluminação foi pensada peça a peça: o pendente em arco sobre a mesa redonda, as arandelas de facho duplo e os nichos acesos à noite.',
            'A pedra clara, os detalhes dourados e um jardim vertical equilibram os tons escuros. O resultado é uma casa pensada para receber.'],
    materiais: [['Madeira escura', 'painéis e ripados'], ['Pedra clara', 'painel da TV'],
                ['Metal dourado', 'peças decorativas e acabamentos'], ['Vegetação', 'jardim vertical']],
    capitulos: [
      { t: 'Estar e jantar', f: [2, 3, 6, 11], l: 'D D',
        nota: 'A mesa redonda é o centro da casa. Sobre ela, um pendente em arco desenha a luz no teto.' },
      { t: 'A luz', f: [4, 5, 13], l: 'T',
        nota: 'Arandelas de facho duplo, fitas de luz nos rodapés e pendentes pontuais: a luz banha as paredes em vez de ofuscar.' },
      { t: 'Detalhes', f: [7, 9, 12, 8, 10, 14], l: 'T T',
        nota: 'São os detalhes que dão personalidade: folhas douradas sobre a madeira, o jardim vertical, a cristaleira acesa, o espelho de forma orgânica.' }
    ],
    leg: { 2: 'O pendente em arco diante do painel da TV em pedra.', 3: 'O desenho do pendente contra o ripado.',
           6: 'O painel em pedra, com nicho iluminado.', 11: 'O canto da TV, com poltrona e obra de arte.',
           4: 'Poltrona, arandela e luz no rodapé.', 5: 'Arandelas com facho para cima e para baixo.',
           13: 'Bancada sob pendentes pontuais.', 7: 'Folhas douradas sobre o painel de madeira.',
           9: 'Jardim vertical e mesa lateral em madeira.', 12: 'Espelho orgânico sobre a madeira.',
           8: 'Arranjo dourado diante do espelho.', 10: 'Cristaleira com prateleiras de vidro iluminadas.',
           14: 'Estante com luz sob cada prateleira.' } },

  { slug: 'casa-jardim', nome: 'Casa A | T', tipo: 'Arquitetura', uso: 'Residencial', ano: '2025', fotos: 4, foco: '50% 60%',
    vertical: true,
    frase: 'Uma casa de linhas retas e varandas profundas, que o verde aos poucos vai ocupar.',
    texto: ['Dois pavimentos em volumes brancos, com grandes esquadrias escuras e uma laje fina que avança sobre a varanda do andar de cima. Na garagem, o revestimento em pedra dá peso à base.',
            'Trepadeiras sobem pelos pilares desde o jardim e suavizam a geometria. Ao anoitecer, a luz embutida no beiral e no chão contorna os volumes.'],
    materiais: [['Pintura branca', 'volumes da fachada'], ['Vidro', 'grandes esquadrias'],
                ['Pedra', 'parede da garagem'], ['Vegetação', 'trepadeiras nos pilares']],
    capitulos: [
      { t: 'Dia e noite', f: [3, 2, 4], l: 'D R',
        nota: 'A mesma casa em dois momentos: o branco sob a luz do dia e as linhas de luz que surgem ao entardecer.' }
    ],
    leg: { 3: 'A fachada frontal, com a garagem revestida em pedra.', 2: 'Ao entardecer, a luz no beiral contorna a varanda.',
           4: 'Em perspectiva, com as trepadeiras subindo pelos pilares.' } },

  { slug: 'apartamento-cc', nome: 'Apartamento C | C', tipo: 'Interiores', uso: 'Residencial', ano: '2025', fotos: 3, foco: '50% 55%',
    frase: 'Salas integradas, envolvidas por madeira, com a varanda como extensão.',
    texto: ['Uma parede inteira revestida de madeira atravessa o estar e o jantar e dá unidade ao ambiente. Os pendentes em disco marcam a mesa, e as prateleiras iluminadas organizam a parede da TV.',
            'Estofados em tons de areia, um tapete verde de desenho orgânico e cadeiras de madeira trazem calor sem pesar.'],
    materiais: [['Madeira', 'parede contínua e cadeiras'], ['Tecidos em tons de areia', 'sofá e assentos'],
                ['Metal', 'estrutura das prateleiras']],
    capitulos: [
      { t: 'Estar e jantar', f: [2, 3], l: 'L A',
        nota: 'Do jantar ao estar, a mesma parede de madeira acompanha todo o percurso, com a varanda aberta de um lado.' }
    ],
    leg: { 2: 'O jantar sob os pendentes em disco, com o estar ao fundo.', 3: 'O estar, com tapete orgânico e obra em tons terrosos.' } },

  { slug: 'clinica-pediatria', nome: 'Clínica de Pediatria', tipo: 'Interiores', uso: 'Comercial', ano: '2025', fotos: 4, foco: '50% 60%',
    frase: 'Uma sala de atendimento infantil onde brincar faz parte do cuidado.',
    texto: ['Planos de cor suave nas paredes, piso em placas coloridas e um trecho de grama convidam a criança a se movimentar assim que entra.',
            'A marcenaria clara guarda bolas, brinquedos e materiais, e a bancada dupla serve ao atendimento. Um espelho amplia a sala, e um anel de luz no teto ilumina sem ofuscar.'],
    materiais: [['Madeira clara', 'armários e bancada'], ['Pintura em cores suaves', 'planos geométricos nas paredes'],
                ['Piso emborrachado', 'área de atividades'], ['Grama sintética', 'canto de brincar']],
    capitulos: [
      { t: 'A sala', f: [2, 3, 4], l: 'D R',
        nota: 'Tudo na altura da criança: brinquedos ao alcance, área livre no centro e cantos que estimulam o movimento.' }
    ],
    leg: { 2: 'Armários claros, bancada dupla e bolas de fisioterapia no alto.', 3: 'O espelho amplia a sala e repete o anel de luz do teto.',
           4: 'Espaldar e cama elástica junto à parede colorida.' } },

  { slug: 'consultorio-medico', nome: 'Consultório Médico', tipo: 'Interiores', uso: 'Comercial', ano: '2025', fotos: 3, foco: '50% 55%',
    frase: 'Um consultório com jeito de escritório em casa e a cidade pela janela.',
    texto: ['A estante de madeira iluminada ocupa a parede do fundo e dá ao ambiente um tom pessoal, com livros, objetos e uma obra de arte. A mesa de cantos arredondados aproxima médico e paciente.',
            'Poltronas macias e cortinas leves completam um espaço sereno, longe da imagem fria de consultório.'],
    materiais: [['Madeira', 'estante, mesa e piso'], ['Bouclé', 'poltronas'], ['Pedra clara', 'painel iluminado']],
    capitulos: [
      { t: 'Atendimento', f: [2, 3], l: 'A R',
        nota: 'A conversa acontece numa mesa, e não atrás de um balcão: poltronas confortáveis para o paciente e a cidade ao lado.' }
    ],
    leg: { 2: 'A mesa de cantos arredondados diante da estante iluminada.', 3: 'A mesa redonda para conversa e o painel em pedra clara iluminado.' } }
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
  const contato = document.querySelector('#contato, .convite') || document.querySelector('footer');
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
