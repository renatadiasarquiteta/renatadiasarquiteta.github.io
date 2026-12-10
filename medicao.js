/* Medição de visitas (Google Analytics 4) com aviso de cookies.
   - Até a pessoa escolher, nenhum cookie é gravado (modo de consentimento do Google).
   - "Aceitar" libera os cookies de medição; "Recusar" mantém tudo desligado.
   - A escolha fica guardada no navegador; o link "Cookies" no rodapé reabre o aviso.
   - Cliques medidos: WhatsApp, Instagram e o site do GBC Brasil. */
const GA_ID = 'G-HVH0FFRVM1';
const ESCOLHA_COOKIES = 'rd-cookies';

window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', wait_for_update: 500 });
let escolhaCookies = null;
try { escolhaCookies = localStorage.getItem(ESCOLHA_COOKIES); } catch (e) {}
if (escolhaCookies === 'sim') gtag('consent', 'update', { analytics_storage: 'granted' });
gtag('js', new Date());
gtag('config', GA_ID);
(function () {
  const s = document.createElement('script'); s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
})();

/* quem recusa depois de ter aceitado: apaga os cookies do Analytics já gravados */
function apagaCookiesGA() {
  const partes = location.hostname.split('.');
  const dominios = [''];
  for (let i = 0; i < partes.length - 1; i++) dominios.push('; domain=.' + partes.slice(i).join('.'));
  document.cookie.split(';').map(c => c.trim().split('=')[0]).filter(n => n.startsWith('_ga'))
    .forEach(n => dominios.forEach(d => { document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d; }));
}

/* aviso de cookies */
function avisoCookies(forcar) {
  if (!forcar && escolhaCookies) return;
  if (document.getElementById('aviso-cookies')) return;
  const aviso = document.createElement('div');
  aviso.id = 'aviso-cookies'; aviso.className = 'aviso-cookies';
  aviso.setAttribute('role', 'dialog'); aviso.setAttribute('aria-label', 'Aviso de cookies');
  aviso.innerHTML = `<p>Este site usa cookies para entender como é visitado. Nenhum dado é usado para anúncios. <a href="privacidade.html">Política de privacidade</a></p>
    <div class="aviso-botoes"><button type="button" data-escolha="nao">Recusar</button><button type="button" data-escolha="sim" class="aceitar">Aceitar</button></div>`;
  aviso.addEventListener('click', e => {
    const b = e.target.closest('button[data-escolha]'); if (!b) return;
    escolhaCookies = b.dataset.escolha;
    try { localStorage.setItem(ESCOLHA_COOKIES, escolhaCookies); } catch (err) {}
    gtag('consent', 'update', { analytics_storage: escolhaCookies === 'sim' ? 'granted' : 'denied' });
    if (escolhaCookies === 'nao') apagaCookiesGA();
    aviso.classList.remove('mostra');
    setTimeout(() => aviso.remove(), 500);
  });
  document.body.appendChild(aviso);
  requestAnimationFrame(() => requestAnimationFrame(() => aviso.classList.add('mostra')));
}

/* cliques que interessam: contato e redes */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href]'); if (!a) return;
  const href = a.href;
  const lugar = a.closest('.whats') ? 'botao_flutuante' : a.closest('.menu-cel') ? 'menu' : a.closest('.insta') ? 'secao_instagram'
    : a.closest('#contato') ? 'contato' : a.closest('.sobre') ? 'sobre' : a.closest('.convite') ? 'convite_projeto' : a.closest('.escritorio') ? 'escritorio' : 'outro';
  if (href.includes('wa.me/')) gtag('event', 'clique_whatsapp', { local: lugar, pagina: location.pathname + location.search });
  else if (href.includes('instagram.com')) gtag('event', 'clique_instagram', { local: lugar, pagina: location.pathname + location.search });
  else if (href.includes('gbcbrasil.org.br')) gtag('event', 'clique_gbc', { local: lugar });
  else if (href.includes('maps.google.com/?cid=')) gtag('event', 'clique_avaliacoes', { local: lugar });
  else if (href.includes('#lrd=')) gtag('event', 'clique_avaliar', { local: lugar });
  else if (href.includes('google.com/maps/dir')) gtag('event', 'clique_rota', { local: lugar });
});

document.addEventListener('DOMContentLoaded', () => {
  const rodape = document.querySelector('footer > span') || document.querySelector('footer');
  if (rodape) {
    const link = document.createElement('button'); link.type = 'button'; link.className = 'link-cookies'; link.textContent = 'Cookies';
    link.addEventListener('click', () => avisoCookies(true));
    const priv = document.createElement('a'); priv.href = 'privacidade.html'; priv.className = 'link-cookies'; priv.textContent = 'Privacidade';
    rodape.append(' · ', link, ' · ', priv);
  }
  setTimeout(() => avisoCookies(false), 1200);
});
