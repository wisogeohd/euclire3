/**
 * CRPR — Impressum (Legal Notice)
 *
 * ┌──────────────────────────────────────────────────────────────────────┐
 * │  BITTE AUSFÜLLEN: Alle Angaben im Objekt LEGAL_INFO unten.            │
 * │  Felder mit "[…]" sind Platzhalter und werden auf der Seite rot       │
 * │  markiert, solange sie nicht ersetzt wurden.                          │
 * │  Optionale Felder können auf '' gesetzt werden – sie werden dann      │
 * │  ausgeblendet.                                                        │
 * └──────────────────────────────────────────────────────────────────────┘
 *
 * Aufruf: Link in der Navigationsleiste oder direkt über index.html#impressum
 */

const LEGAL_INFO = {
  // ── Anbieter / Provider ──────────────────────────────────────────────
  provider:        'Ann-Christine Link',
  providerExtra:   'Geographisches Institut',          // optional
  street:          'Berliner Straße 48',
  city:            '69120 Heidelberg',
  country:         'Deutschland',

  // Optional (v. a. für Universitäten / öffentliche Einrichtungen):
  legalForm:       '',   // z. B. 'Körperschaft des öffentlichen Rechts'
  representedBy:   '',   // z. B. 'Prof. Dr. … (Rektor/in)'
  supervisory:     '',   // zuständige Aufsichtsbehörde
  vatId:           '',   // USt-IdNr. nach § 27a UStG

  // ── Kontakt / Contact ────────────────────────────────────────────────
  email:           'ann-christine.link@uni-heidelberg.de',
  phone:           '',   // optional

  // ── Verantwortlich für den Inhalt (§ 18 Abs. 2 MStV) ─────────────────
  contentResponsible:        'Ann-Christine Link',
  contentResponsibleAddress: '',
};

// ── Helpers ─────────────────────────────────────────────────────────────
function legalEsc(s) {
  return String(s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
// Wert ausgeben; Platzhalter "[…]" hervorheben
function v(key) {
  const val = LEGAL_INFO[key] || '';
  const html = legalEsc(val);
  return /^\[.*\]$/.test(val) ? `<span class="legal-placeholder">${html}</span>` : html;
}
function line(key, prefix = '') {
  return LEGAL_INFO[key] ? `${prefix}${v(key)}<br>` : '';
}
function mailLink() {
  const m = LEGAL_INFO.email || '';
  return /^\[.*\]$/.test(m) || !m ? v('email')
    : `<a href="mailto:${legalEsc(m)}">${legalEsc(m)}</a>`;
}
function addressBlock() {
  return `${v('provider')}<br>${line('providerExtra')}${v('street')}<br>${v('city')}<br>${line('country')}`;
}

// ── Inhalte / Content ───────────────────────────────────────────────────
const LEGAL_CONTENT = {
  de: {
    imprint_title: 'Impressum',
    imprint: () => `
      <h3>Angaben gemäß § 5 DDG</h3>
      <p>${addressBlock()}</p>
      ${LEGAL_INFO.legalForm ? `<p>Rechtsform: ${v('legalForm')}</p>` : ''}
      ${LEGAL_INFO.representedBy ? `<p>Vertreten durch: ${v('representedBy')}</p>` : ''}
      ${LEGAL_INFO.supervisory ? `<p>Zuständige Aufsichtsbehörde: ${v('supervisory')}</p>` : ''}
      ${LEGAL_INFO.vatId ? `<p>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: ${v('vatId')}</p>` : ''}

      <h3>Kontakt</h3>
      <p>E-Mail: ${mailLink()}<br>${line('phone', 'Telefon: ')}</p>

      <h3>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h3>
      <p>${v('contentResponsible')}<br>${line('contentResponsibleAddress')}</p>

      <h3>Haftung für Inhalte</h3>
      <p>Die Inhalte dieser Webseite wurden mit größtmöglicher Sorgfalt erstellt. Für die
      Richtigkeit, Vollständigkeit und Aktualität der Inhalte, insbesondere der in der
      Falldatenbank zusammengetragenen Angaben, kann jedoch keine Gewähr übernommen werden.
      Die Falldaten beruhen auf öffentlich zugänglichen Quellen, die in der Detailansicht
      des jeweiligen Falls angegeben sind.</p>

      <h3>Haftung für Links</h3>
      <p>Diese Webseite enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir
      keinen Einfluss haben. Für die Inhalte der verlinkten Seiten ist stets der jeweilige
      Anbieter oder Betreiber verantwortlich. Zum Zeitpunkt der Verlinkung waren keine
      Rechtsverstöße erkennbar. Bei Bekanntwerden von Rechtsverletzungen werden derartige
      Links umgehend entfernt.</p>

      <h3>Lizenz und Kartendaten</h3>
      <p>Die Inhalte dieser Plattform stehen, soweit nicht anders angegeben, unter der Lizenz
      <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.de" target="_blank" rel="noopener noreferrer">Creative Commons
      Namensnennung – Weitergabe unter gleichen Bedingungen 4.0 International (CC BY-SA 4.0)</a>.</p>
      <p>Kartendaten: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap-Mitwirkende</a>
      (ODbL). Kartenbibliothek: <a href="https://leafletjs.com/" target="_blank" rel="noopener noreferrer">Leaflet</a>.</p>
    `,
  },

  en: {
    imprint_title: 'Legal Notice',
    imprint: () => `
      <p class="legal-note">The legally binding version of this legal notice is the German version.</p>
      <h3>Information pursuant to § 5 DDG (German Digital Services Act)</h3>
      <p>${addressBlock()}</p>
      ${LEGAL_INFO.legalForm ? `<p>Legal form: ${v('legalForm')}</p>` : ''}
      ${LEGAL_INFO.representedBy ? `<p>Represented by: ${v('representedBy')}</p>` : ''}
      ${LEGAL_INFO.supervisory ? `<p>Supervisory authority: ${v('supervisory')}</p>` : ''}
      ${LEGAL_INFO.vatId ? `<p>VAT ID pursuant to § 27a UStG: ${v('vatId')}</p>` : ''}

      <h3>Contact</h3>
      <p>Email: ${mailLink()}<br>${line('phone', 'Phone: ')}</p>

      <h3>Responsible for content pursuant to § 18 (2) MStV</h3>
      <p>${v('contentResponsible')}<br>${line('contentResponsibleAddress')}</p>

      <h3>Liability for content</h3>
      <p>The content of this website has been compiled with the greatest possible care.
      However, no guarantee can be given for the accuracy, completeness or timeliness of
      the content, in particular of the information compiled in the case database. The case
      data are based on publicly available sources, which are listed in the detail view of
      each case.</p>

      <h3>Liability for links</h3>
      <p>This website contains links to external third-party websites over whose content we
      have no control. The respective provider or operator is always responsible for the
      content of linked pages. No legal violations were apparent at the time of linking.
      Should we become aware of any infringements, such links will be removed immediately.</p>

      <h3>License and map data</h3>
      <p>Unless stated otherwise, the content of this platform is licensed under
      <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">Creative Commons
      Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)</a>.</p>
      <p>Map data: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>
      (ODbL). Map library: <a href="https://leafletjs.com/" target="_blank" rel="noopener noreferrer">Leaflet</a>.</p>
    `,
  },
};

// Logo Universität Heidelberg / Geographisches Institut (lokal: img/)
const LEGAL_LOGO = `
  <a class="legal-logo" href="https://www.geog.uni-heidelberg.de/" target="_blank" rel="noopener noreferrer">
    <img src="img/logo-geog-uni-heidelberg.svg"
         alt="Universität Heidelberg – Geographisches Institut" width="455" height="104">
  </a>`;

// ── Modal-Logik ─────────────────────────────────────────────────────────
let legalOpen = false;

function renderLegalModal() {
  const modal = document.getElementById('legal-modal');
  if (!modal || !legalOpen) return;
  const lang = (typeof currentLang !== 'undefined' && LEGAL_CONTENT[currentLang]) ? currentLang : 'de';
  const c = LEGAL_CONTENT[lang];
  document.getElementById('legal-title').textContent = c.imprint_title;
  document.getElementById('legal-body').innerHTML = LEGAL_LOGO + c.imprint();
}

function openLegal() {
  const modal = document.getElementById('legal-modal');
  if (!modal) return;
  legalOpen = true;
  renderLegalModal();
  modal.hidden = false;
  document.getElementById('legal-body').scrollTop = 0;
  document.getElementById('legal-close').focus();
}

function closeLegal() {
  const modal = document.getElementById('legal-modal');
  if (!modal) return;
  modal.hidden = true;
  legalOpen = false;
  if (location.hash === '#impressum') {
    history.replaceState(null, '', location.pathname + location.search);
  }
}

function syncLegalWithHash() {
  if (location.hash === '#impressum') openLegal();
  else if (legalOpen) closeLegal();
}

document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('legal-modal');
  if (!modal) return;
  document.getElementById('legal-close').addEventListener('click', closeLegal);
  modal.addEventListener('click', e => { if (e.target === modal) closeLegal(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && legalOpen) closeLegal();
  });
  window.addEventListener('hashchange', syncLegalWithHash);
  syncLegalWithHash();
});
