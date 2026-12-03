(function(){
// ============================================================
// BRAND LOGO SVG (Exact Transparent Orange Geometric Mark)
// ============================================================
function getLogoSvg(size){
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="flex-shrink:0;display:block;">' +
    '<polygon points="3.6,96.2 7.0,66.2 23.1,61.9 14.9,96.2" fill="#F55F08"/>' +
    '<polygon points="21.5,96.2 31.3,49.0 52.0,43.5 36.8,96.2" fill="#F55F08"/>' +
    '<polygon points="24.0,40.8 29.7,18.7 78.3,3.8 96.4,3.8 70.6,95.4 50.4,96.2 75.0,29.4 72.7,28.5" fill="#F55F08"/>' +
  '</svg>';
}

function getBrandWordmarkHtml(accentColor){
  var accentStyle = accentColor ? ' style="color:' + accentColor + ';"' : '';
  return '<span style="text-transform:none;letter-spacing:-0.02em;">Indian<b' + accentStyle + '>Digitals</b></span>';
}

// ============================================================
// NEW B2B SAAS SERVICES LIST (Injected into Header & Footer)
// ============================================================
var NEW_SAAS_SERVICES = [
  { name: 'Content Production for B2B SaaS', url: '/services/content-production-for-b2b-saas/' },
  { name: 'B2B SaaS Content Writing Agency', url: '/services/b2b-saas-content-writing-agency/' },
  { name: 'Content Refresh for B2B SaaS', url: '/services/content-refresh-for-b2b-saas/' },
  { name: 'Website & Landing Page Copy for B2B SaaS', url: '/services/website-and-landing-page-copy-for-b2b-saas-brands/' },
  { name: 'Case Studies Writing for B2B SaaS', url: '/services/case-studies-writing-for-b2b-saas-brands/' }
];

// ============================================================
// FREE RESOURCES LIST (Playbooks)
// ============================================================
var FREE_RESOURCES = [
  { name: 'Free Product-Led Content Playbook', url: '/free-resources/free-product-led-content-playbook/' },
  { name: 'BOFU Content Creation Free Playbook', url: '/free-resources/bofu-content-creation-free-playbook/' }
];

// ============================================================
// FREE TOOLS LIST (Add new tools here in the future!)
// ============================================================
var FREE_TOOLS = [
  { name: 'Google Review QR Code Generator', url: '/free-tools/google-review-qr-code-generator/' },
  { name: 'Website SEO Checker', url: '/free-tools/website-seo-checker/' },
  { name: 'llms.txt & AI Crawler Generator', url: '/free-tools/llms-txt-generator/' },
  { name: 'LinkedIn Post Formatter & Hook Previewer', url: '/free-tools/linkedin-post-formatter/' },
  { name: 'WhatsApp Business Link & QR Generator', url: '/free-tools/whatsapp-link-qr-generator/' }
];

// ============================================================
// ABOUT PAGES LIST (Add future About pages here as they go live!)
// ============================================================
var ABOUT_PAGES = [
  { name: 'How We Write', url: '/about/how-we-write/' },
  { name: 'In the News', url: '/about/in-the-news/' }
];

// ============================================================
// VERIFIED REVIEW & DIRECTORY STICKERS (Keep as-is for reviews)
// ============================================================
var REVIEW_BADGES = [
  { name: 'Clutch', sub: '5.0 Rating ★', url: 'https://clutch.co/profile/indian-digitals', bg: '#1e293b', fg: '#ff3d2e', mark: 'C' },
  { name: 'G2', sub: 'Verified Reviews', url: 'https://www.g2.com/products/indian-digitals/reviews', bg: '#ff492c', fg: '#ffffff', mark: 'G2' },
  { name: 'Trustpilot', sub: 'Customer Rated', url: 'https://www.trustpilot.com/review/indiandigitals.com', bg: '#00b67a', fg: '#ffffff', mark: '★' },
  { name: 'Crunchbase', sub: 'Company Profile', url: 'https://www.crunchbase.com/organization/indian-digitals', bg: '#0288d1', fg: '#ffffff', mark: 'cb' },
  { name: 'DesignRush', sub: 'Top Agency', url: 'https://www.designrush.com/agency/profile/indian-digitals', bg: '#1d4ed8', fg: '#ffffff', mark: 'DR' },
  { name: 'TechBehemoths', sub: 'Verified Partner', url: 'https://techbehemoths.com/company/indian-digitals', bg: '#0f172a', fg: '#38bdf8', mark: 'TB' },
  { name: 'Google (Noida)', sub: 'Write a Review ★', url: 'https://maps.app.goo.gl/61HaWbgc4TwRTyhP9', bg: '#ffffff', fg: '#4285F4', mark: 'G' },
  { name: 'Google (Varanasi)', sub: 'Write a Review ★', url: 'https://maps.app.goo.gl/JNgmXMjXbp7ZfMLm7', bg: '#ffffff', fg: '#34A853', mark: 'G' }
];

// ============================================================
// MONOCHROME WORDMARK + STACKED SUBTITLE LISTICLE BADGES
// ============================================================
var LISTICLE_BADGES = [
  {
    name: 'The Manifest',
    sub: 'Top Digital Strategy (Oct 2026)',
    titleAttr: 'The Best Digital Strategy Companies - Oct 2026 | The Manifest',
    url: 'https://themanifest.com/company/indian-digitals',
    wordmarkSvg:
      '<svg height="17" viewBox="0 0 176 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<rect x="1" y="3" width="16" height="16" rx="2" stroke="currentColor" stroke-width="2"/>' +
        '<path d="M5 14V8L9 12L13 8V14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<text x="23" y="16" fill="currentColor" font-family="Georgia, \'Times New Roman\', serif" font-weight="700" font-size="14.5" letter-spacing="0.02em">THE MANIFEST</text>' +
      '</svg>'
  },
  {
    name: 'GoodFirms',
    sub: 'Top Digital Marketing Agency',
    titleAttr: 'Leading Digital Marketing Companies in India | GoodFirms',
    url: 'https://www.goodfirms.co/company/indian-digitals',
    wordmarkSvg:
      '<svg height="17" viewBox="0 0 148 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<rect x="1" y="3" width="16" height="16" rx="3" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.6"/>' +
        '<path d="M12.5 8.5H9V11.5H12.2C11.9 13 10.7 14 9.1 14C7.2 14 5.8 12.6 5.8 11C5.8 9.4 7.2 8 9.1 8C10 8 10.8 8.3 11.4 8.9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<text x="23" y="16" fill="currentColor" font-family="Inter, system-ui, -apple-system, sans-serif" font-weight="700" font-size="15" letter-spacing="-0.02em">Good<tspan font-weight="500">Firms</tspan></text>' +
      '</svg>'
  },
  {
    name: 'SelectedFirms',
    sub: 'Top SEO & Social Media (UP)',
    titleAttr: 'Top Social Media Marketing Companies in Uttar Pradesh & Top SEO Companies in India | SelectedFirms',
    url: 'https://selectedfirms.co/agency/indian-digitals',
    wordmarkSvg:
      '<svg height="17" viewBox="0 0 166 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="9,2 16,6.5 16,15.5 9,20 2,15.5 2,6.5" stroke="currentColor" stroke-width="1.8" fill="none"/>' +
        '<path d="M6.2 11.2L8.2 13.2L12.2 9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<text x="22" y="16" fill="currentColor" font-family="Inter, system-ui, -apple-system, sans-serif" font-weight="700" font-size="14.5" letter-spacing="-0.02em">Selected<tspan font-weight="500">Firms</tspan></text>' +
      '</svg>'
  },
  {
    name: 'Sortlist',
    sub: 'Top Growth Marketing Agency',
    titleAttr: 'Top Growth Marketing Agencies in India | Sortlist',
    url: 'https://www.sortlist.com/agency/indian-digitals',
    wordmarkSvg:
      '<svg height="17" viewBox="0 0 124 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<circle cx="9" cy="11" r="7.5" stroke="currentColor" stroke-width="1.8"/>' +
        '<path d="M6.5 9.2C6.5 8 7.6 7.2 9 7.2C10.4 7.2 11.4 7.9 11.4 8.9C11.4 11.2 6.5 10.6 6.5 13C6.5 14.1 7.6 14.8 9 14.8C10.4 14.8 11.5 14 11.5 12.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>' +
        '<text x="22" y="16.2" fill="currentColor" font-family="Inter, system-ui, -apple-system, sans-serif" font-weight="800" font-size="15.5" letter-spacing="-0.02em">sortlist</text>' +
      '</svg>'
  }
];

// ============================================================
// SOCIAL MEDIA ICONS
// ============================================================
var SOCIALS = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/company/indian-digitals/', svg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>' },
  { name: 'X', url: 'https://x.com/IndianDigitals_', svg: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>' },
  { name: 'Pinterest', url: 'https://in.pinterest.com/indiandigitalshq/', svg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.18-5.01 1.18-5.01s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.41 0 .86-.55 2.15-.83 3.34-.24 1 .5 1.81 1.48 1.81 1.78 0 3.14-1.87 3.14-4.58 0-2.39-1.72-4.07-4.18-4.07-2.85 0-4.52 2.14-4.52 4.35 0 .86.33 1.78.75 2.28.08.1.09.19.07.29-.08.32-.25 1-.28 1.14-.04.18-.15.22-.34.13-1.25-.58-2.03-2.41-2.03-3.88 0-3.16 2.3-6.06 6.62-6.06 3.48 0 6.18 2.48 6.18 5.79 0 3.45-2.18 6.23-5.2 6.23-1.02 0-1.97-.53-2.3-1.15l-.63 2.39c-.23.87-.84 1.96-1.25 2.63.94.29 1.94.45 2.98.45 5.52 0 10-4.48 10-10S17.52 2 12 2z"/></svg>' },
  { name: 'Facebook', url: 'https://www.facebook.com/indiandigitalshq/', svg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>' },
  { name: 'Instagram', url: 'https://www.instagram.com/indiandigitalshq/', svg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg>' },
  { name: 'YouTube', url: 'https://www.youtube.com/@IndianDigitalshq', svg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>' }
];

// ============================================================
// CONTEXTUAL LINE-ART SVG ICONS FOR DROPDOWN ITEMS
// ============================================================
var ICON_SVGS = {
  search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  chart: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 16v-3"/><path d="M12 16V9"/><path d="M17 16V5"/></svg>',
  doc: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/></svg>',
  aiDoc: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m12 11 1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1z"/></svg>',
  globe: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8"/><path d="M3.6 15h16.8"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>',
  pin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  megaphone: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-5v12L3 13v-2z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>',
  share: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98"/><path d="m15.41 6.51-6.82 3.98"/></svg>',
  pen: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  mail: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
  layers: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  building: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>',
  book: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
  wrench: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
  news: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>'
};

function getContextualIcon(text, href, isLocation){
  var t = (text + ' ' + href).toLowerCase();
  if(isLocation) return ICON_SVGS.pin;
  if(t.indexOf('seo') !== -1 && t.indexOf('local') === -1) return ICON_SVGS.search;
  if(t.indexOf('local') !== -1 || t.indexOf('google business') !== -1) return ICON_SVGS.pin;
  if(t.indexOf('ai search') !== -1 || t.indexOf('aeo') !== -1 || t.indexOf('geo') !== -1 || t.indexOf('llms') !== -1) return ICON_SVGS.aiDoc;
  if(t.indexOf('paid') !== -1 || t.indexOf('ads') !== -1) return ICON_SVGS.megaphone;
  if(t.indexOf('social') !== -1 || t.indexOf('whatsapp') !== -1) return ICON_SVGS.share;
  if(t.indexOf('linkedin') !== -1 || t.indexOf('ghostwriting') !== -1 || t.indexOf('copy') !== -1) return ICON_SVGS.pen;
  if(t.indexOf('email') !== -1) return ICON_SVGS.mail;
  if(t.indexOf('website') !== -1 || t.indexOf('development') !== -1) return ICON_SVGS.globe;
  if(t.indexOf('playbook') !== -1 || t.indexOf('case stud') !== -1 || t.indexOf('how we write') !== -1) return ICON_SVGS.book;
  if(t.indexOf('news') !== -1) return ICON_SVGS.news;
  if(t.indexOf('tool') !== -1 || t.indexOf('generator') !== -1 || t.indexOf('checker') !== -1 || t.indexOf('formatter') !== -1) return ICON_SVGS.wrench;
  if(t.indexOf('content') !== -1 || t.indexOf('writing') !== -1 || t.indexOf('blog') !== -1 || t.indexOf('refresh') !== -1) return ICON_SVGS.doc;
  if(t.indexOf('saas') !== -1 || t.indexOf('tech') !== -1 || t.indexOf('analytics') !== -1) return ICON_SVGS.chart;
  if(t.indexOf('industries') !== -1 || t.indexOf('manufacturing') !== -1 || t.indexOf('real estate') !== -1 || t.indexOf('financial') !== -1 || t.indexOf('healthcare') !== -1 || t.indexOf('b2b') !== -1) return ICON_SVGS.building;
  return ICON_SVGS.layers;
}

// ============================================================
// ENSURE TOPBAR + HEADER WRAPPER EXIST ON EVERY PAGE AUTOMATICALLY
// ============================================================
function ensureGlobalHeaderShell(){
  var hdr = document.querySelector('header.hdr');
  if(!hdr) return;

  if(!document.querySelector('.topbar')){
    var topbar = document.createElement('div');
    topbar.className = 'topbar';
    topbar.innerHTML = 'New Search Architecture Ready: Google AI Overviews, Perplexity &amp; ChatGPT Optimization &nbsp;&bull;&nbsp; 10+ Years Active &nbsp;&bull;&nbsp; 100+ Clients Guided';
    hdr.parentNode.insertBefore(topbar, hdr);
  }

  var wrap = hdr.querySelector('.wrap');
  if(!wrap){
    wrap = document.createElement('div');
    wrap.className = 'wrap hdr-in';
    while(hdr.firstChild){
      wrap.appendChild(hdr.firstChild);
    }
    hdr.appendChild(wrap);
  } else {
    wrap.classList.add('hdr-in');
  }

  if(!wrap.querySelector('.logo')){
    var logoA = document.createElement('a');
    logoA.className = 'logo';
    logoA.href = '/';
    logoA.setAttribute('aria-label', 'Indian Digitals home');
    logoA.innerHTML = '<span>IndianDigitals</span>';
    wrap.insertBefore(logoA, wrap.firstChild);
  }

  if(!wrap.querySelector('nav.nav')){
    var navEl = document.createElement('nav');
    navEl.className = 'nav';
    navEl.innerHTML =
      '<div class="dd"><a href="/services/">Services &#9662;</a><div class="ddm">' +
        '<a href="/services/website-development/">Website Development</a>' +
        '<a href="/services/seo-services/">Search Engine Optimization (SEO)</a>' +
        '<a href="/services/local-seo-google-business-profile/">Local SEO &amp; Google Business Profile</a>' +
        '<a href="/services/ai-search-optimization/">AI Search Optimization (GEO, AEO, LLMO)</a>' +
        '<a href="/services/paid-media-management/">Paid Media Management</a>' +
        '<a href="/services/social-media-marketing/">Social Media Marketing</a>' +
        '<a href="/services/linkedin-strategy-ghostwriting/">LinkedIn Strategy &amp; Executive Ghostwriting</a>' +
        '<a href="/services/content-strategy/">Content Strategy &amp; Editorial Planning</a>' +
        '<a href="/services/content-writing-blog-production/">Content Writing &amp; Blog Production</a>' +
        '<a href="/services/b2b-business-writing/">B2B Business Writing &amp; Sales Enablement</a>' +
        '<a href="/services/email-marketing/">Email Marketing &amp; Lifecycle Automation</a>' +
        '<a href="/services/graphic-design/">Graphic Design &amp; Creative Production</a>' +
        '<a href="/services/complete-digital-marketing/">Complete Digital Marketing Management</a>' +
      '</div></div>' +
      '<div class="dd"><a href="/industries/">Industries &#9662;</a><div class="ddm">' +
        '<a href="/industries/b2b-professional-services/">B2B &amp; Professional Services</a>' +
        '<a href="/industries/saas-technology/">SaaS &amp; Technology</a>' +
        '<a href="/industries/manufacturing/">Manufacturing &amp; Heavy Industry</a>' +
        '<a href="/industries/healthcare-diagnostics/">Healthcare &amp; Diagnostics</a>' +
        '<a href="/industries/real-estate/">Real Estate &amp; Developments</a>' +
        '<a href="/industries/financial-services/">Financial Services</a>' +
        '<a href="/industries/ecommerce-retail/">E-commerce &amp; Retail Brands</a>' +
        '<a href="/industries/education-edtech/">Education &amp; EdTech</a>' +
        '<a href="/industries/logistics-supply-chain/">Logistics &amp; Supply Chain</a>' +
        '<a href="/industries/consulting-advisory/">Consulting &amp; Advisory</a>' +
        '<a href="/industries/local-multi-unit-businesses/">Local Multi-Unit Businesses</a>' +
        '<a href="/industries/startups-scaleups/">Funded Startups &amp; Scaleups</a>' +
      '</div></div>' +
      '<div class="dd"><a href="/locations/">Locations &#9662;</a><div class="ddm">' +
        '<a href="/digital-marketing-agency-in-noida/">Noida</a>' +
        '<a href="/digital-marketing-agency-in-varanasi/">Varanasi</a>' +
        '<a href="/digital-marketing-agency-in-ahmedabad/">Ahmedabad</a>' +
        '<a href="/digital-marketing-agency-in-prayagraj/">Prayagraj</a>' +
        '<a href="/locations/"><b>All locations &rarr;</b></a>' +
      '</div></div>' +
      '<a href="/blog">Blogs</a>' +
      '<a class="btn" href="/contact/">Let\'s Talk</a>';
    wrap.appendChild(navEl);
  }
}

// ============================================================
// INJECT CENTERED PILL-BAR HEADER + MEGA-DROPDOWN + FOOTER STYLES
// ============================================================
function injectDropdownStyles(){
  if(document.getElementById('id-mega-dd-styles')) return;
  var style = document.createElement('style');
  style.id = 'id-mega-dd-styles';
  style.textContent =
    /* Hide header on scroll down, show on scroll up */
    'header.hdr {' +
      'position: sticky !important;' +
      'top: 0 !important;' +
      'z-index: 9990 !important;' +
      'transition: transform 0.24s ease !important;' +
      'will-change: transform !important;' +
    '}' +
    'header.hdr.hdr-hidden {' +
      'transform: translateY(calc(-100% - 2px)) !important;' +
    '}' +
    '.topbar.topbar-hidden {' +
      'transform: translateY(-100%) !important;' +
      'transition: transform 0.24s ease !important;' +
    '}' +

    /* Shared icon badge & dropdown link styling */
    'header.hdr nav.nav .ddm a {' +
      'display: flex !important;' +
      'align-items: center !important;' +
      'gap: 11px !important;' +
      'padding: 9px 11px !important;' +
      'border-radius: 10px !important;' +
      'line-height: 1.32 !important;' +
      'font-size: 13.5px !important;' +
      'font-weight: 500 !important;' +
      'text-transform: none !important;' +
      'letter-spacing: normal !important;' +
      'white-space: normal !important;' +
      'pointer-events: auto !important;' +
      'cursor: pointer !important;' +
      'position: relative !important;' +
      'z-index: 2 !important;' +
      'transition: background 0.16s ease, color 0.16s ease !important;' +
    '}' +
    'header.hdr nav.nav .ddm a * {' +
      'pointer-events: none !important;' +
    '}' +
    'header.hdr nav.nav .ddm a .dd-ico {' +
      'width: 34px !important;' +
      'height: 34px !important;' +
      'min-width: 34px !important;' +
      'border-radius: 9px !important;' +
      'display: inline-flex !important;' +
      'align-items: center !important;' +
      'justify-content: center !important;' +
      'flex-shrink: 0 !important;' +
    '}' +

    /* Footer Monochrome Wordmark + Stacked Subtitle Badges */
    'footer.ftr { overflow: hidden !important; }' +
    'footer.ftr .ftr-listicle-badges {' +
      'display: grid !important;' +
      'grid-template-columns: repeat(2, minmax(0, 1fr)) !important;' +
      'gap: 8px !important;' +
      'margin-top: 12px !important;' +
    '}' +
    'footer.ftr .ftr-listicle-badge {' +
      'display: flex !important;' +
      'flex-direction: column !important;' +
      'align-items: flex-start !important;' +
      'justify-content: center !important;' +
      'gap: 5px !important;' +
      'padding: 10px 12px !important;' +
      'border-radius: 10px !important;' +
      'background: rgba(255, 255, 255, 0.03) !important;' +
      'border: 1px solid rgba(255, 255, 255, 0.10) !important;' +
      'color: #e2e8f0 !important;' +
      'text-decoration: none !important;' +
      'transition: background 0.16s ease, border-color 0.16s ease, color 0.16s ease, transform 0.16s ease !important;' +
    '}' +
    'footer.ftr .ftr-listicle-badge:hover {' +
      'background: rgba(255, 255, 255, 0.07) !important;' +
      'border-color: rgba(255, 255, 255, 0.24) !important;' +
      'color: #ffffff !important;' +
      'transform: translateY(-1px) !important;' +
    '}' +
    'footer.ftr .ftr-listicle-wm {' +
      'display: inline-flex !important;' +
      'align-items: center !important;' +
      'color: #f8fafc !important;' +
      'opacity: 0.94 !important;' +
    '}' +
    'footer.ftr .ftr-listicle-sub {' +
      'font-size: 9.5px !important;' +
      'font-weight: 700 !important;' +
      'line-height: 1.25 !important;' +
      'letter-spacing: 0.06em !important;' +
      'text-transform: uppercase !important;' +
      'color: #9aa8b2 !important;' +
    '}' +

    /* Footer Security & Protection Badges (Cloudflare + DMCA) */
    'footer.ftr .ftr-trust-seals {' +
      'display: flex !important;' +
      'flex-wrap: wrap !important;' +
      'align-items: flex-start !important;' +
      'gap: 18px !important;' +
      'margin-top: 16px !important;' +
      'padding-top: 14px !important;' +
      'border-top: 1px solid rgba(255, 255, 255, 0.08) !important;' +
    '}' +
    'footer.ftr .ftr-seal-block {' +
      'display: flex !important;' +
      'flex-direction: column !important;' +
      'align-items: flex-start !important;' +
      'gap: 6px !important;' +
    '}' +
    'footer.ftr .ftr-seal-lbl {' +
      'font-size: 10px !important;' +
      'font-weight: 700 !important;' +
      'letter-spacing: 0.08em !important;' +
      'text-transform: uppercase !important;' +
      'color: #9aa8b2 !important;' +
      'line-height: 1.2 !important;' +
    '}' +
    'footer.ftr .ftr-cf-badge {' +
      'display: inline-flex !important;' +
      'flex-direction: column !important;' +
      'align-items: flex-start !important;' +
      'gap: 1px !important;' +
      'text-decoration: none !important;' +
      'color: #ffffff !important;' +
      'padding: 2px 0 !important;' +
    '}' +
    'footer.ftr .dmca-badge {' +
      'display: inline-flex !important;' +
      'align-items: center !important;' +
      'line-height: 1 !important;' +
    '}' +
    'footer.ftr .dmca-badge img {' +
      'display: block !important;' +
      'height: 24px !important;' +
      'width: auto !important;' +
    '}' +

    /* Footer left logo below trust seals, centered copyright, and huge bottom wordmark */
    'footer.ftr .ftr-left-logo {' +
      'display: inline-flex !important;' +
      'align-items: center !important;' +
      'gap: 10px !important;' +
      'margin-top: 20px !important;' +
      'text-decoration: none !important;' +
      'font-size: 20px !important;' +
      'font-weight: 700 !important;' +
      'color: #ffffff !important;' +
    '}' +
    'footer.ftr .ftr-copy-center {' +
      'text-align: center !important;' +
      'color: #9aa8b2 !important;' +
      'font-size: 13.5px !important;' +
      'margin: 44px 0 18px 0 !important;' +
      'padding-top: 24px !important;' +
      'border-top: 1px solid rgba(255, 255, 255, 0.08) !important;' +
    '}' +
    'footer.ftr .ftr-giant-wordmark {' +
      'display: block !important;' +
      'width: 100% !important;' +
      'text-align: center !important;' +
      'font-size: clamp(56px, 13.2vw, 196px) !important;' +
      'font-weight: 800 !important;' +
      'line-height: 0.9 !important;' +
      'letter-spacing: -0.04em !important;' +
      'text-transform: none !important;' +
      'user-select: none !important;' +
      'pointer-events: none !important;' +
      'margin-top: 4px !important;' +
      'margin-bottom: -10px !important;' +
      'background: linear-gradient(180deg, rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0.05) 95%) !important;' +
      '-webkit-background-clip: text !important;' +
      'background-clip: text !important;' +
      'color: transparent !important;' +
    '}' +
    'footer.ftr .ftr-giant-wordmark b {' +
      'font-weight: 800 !important;' +
      'background: linear-gradient(180deg, rgba(245, 95, 8, 0.42) 0%, rgba(245, 95, 8, 0.08) 95%) !important;' +
      '-webkit-background-clip: text !important;' +
      'background-clip: text !important;' +
      'color: transparent !important;' +
    '}' +

    /* Desktop Split Header: Left Logo | Centered Pill Nav | Right CTA Pill */
    '@media (min-width: 961px) {' +
      'header.hdr, header.hdr .wrap, header.hdr nav.nav { overflow: visible !important; }' +
      'header.hdr .wrap {' +
        'display: flex !important;' +
        'align-items: center !important;' +
        'justify-content: space-between !important;' +
        'gap: 12px !important;' +
      '}' +
      'header.hdr .logo {' +
        'flex-shrink: 0 !important;' +
      '}' +
      'header.hdr nav.nav {' +
        'display: inline-flex !important;' +
        'align-items: center !important;' +
        'justify-content: center !important;' +
        'gap: 2px !important;' +
        'padding: 5px 10px !important;' +
        'border-radius: 999px !important;' +
        'background: #ffffff !important;' +
        'border: 1px solid #e2e8f0 !important;' +
        'box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04) !important;' +
        'margin: 0 auto !important;' +
      '}' +
      'header.hdr nav.nav > a,' +
      'header.hdr nav.nav > .dd > a {' +
        'padding: 7px 10px !important;' +
        'border-radius: 999px !important;' +
        'font-size: 12px !important;' +
        'font-weight: 700 !important;' +
        'text-transform: uppercase !important;' +
        'letter-spacing: 0.05em !important;' +
        'white-space: nowrap !important;' +
        'border: none !important;' +
        'transition: background 0.16s ease, color 0.16s ease !important;' +
      '}' +
      'header.hdr nav.nav > a:hover,' +
      'header.hdr nav.nav > .dd:hover > a,' +
      'header.hdr nav.nav > .dd.dd-open > a {' +
        'background: #f8fafc !important;' +
        'color: #F55F08 !important;' +
      '}' +
      'header.hdr .hdr-cta-btn {' +
        'display: inline-flex !important;' +
        'align-items: center !important;' +
        'justify-content: center !important;' +
        'padding: 10px 20px !important;' +
        'border-radius: 999px !important;' +
        'background: #F55F08 !important;' +
        'color: #ffffff !important;' +
        'font-size: 12px !important;' +
        'font-weight: 700 !important;' +
        'text-transform: uppercase !important;' +
        'letter-spacing: 0.05em !important;' +
        'white-space: nowrap !important;' +
        'text-decoration: none !important;' +
        'border: 1px solid #F55F08 !important;' +
        'box-shadow: 0 4px 14px rgba(245, 95, 8, 0.25) !important;' +
        'flex-shrink: 0 !important;' +
        'transition: transform 0.16s ease, box-shadow 0.16s ease, background 0.16s ease !important;' +
      '}' +
      'header.hdr .hdr-cta-btn:hover {' +
        'background: #e05200 !important;' +
        'box-shadow: 0 6px 20px rgba(245, 95, 8, 0.34) !important;' +
        'transform: translateY(-1px) !important;' +
      '}' +

      /* Dropdown positioning & clean hover bridge without blocking horizontal rows */
      'header.hdr nav.nav .dd:not(.mega-dd) { position: relative !important; }' +
      'header.hdr nav.nav .dd:not(.mega-dd)::after {' +
        'content: "" !important;' +
        'position: absolute !important;' +
        'left: -12px !important;' +
        'right: -12px !important;' +
        'top: 100% !important;' +
        'height: 16px !important;' +
        'background: transparent !important;' +
        'display: none !important;' +
        'pointer-events: auto !important;' +
        'z-index: 9998 !important;' +
      '}' +
      'header.hdr nav.nav .dd:not(.mega-dd):hover::after,' +
      'header.hdr nav.nav .dd:not(.mega-dd).dd-open::after {' +
        'display: block !important;' +
      '}' +
      'header.hdr nav.nav .dd:not(.mega-dd) > .ddm {' +
        'margin-top: 10px !important;' +
        'border-radius: 14px !important;' +
        'box-shadow: 0 16px 36px rgba(15, 23, 42, 0.10), 0 2px 6px rgba(15, 23, 42, 0.04) !important;' +
        'pointer-events: auto !important;' +
        'z-index: 10000 !important;' +
      '}' +
      'header.hdr nav.nav .dd:not(.mega-dd):hover > .ddm,' +
      'header.hdr nav.nav .dd:not(.mega-dd).dd-open > .ddm {' +
        'display: block !important;' +
      '}' +
      'header.hdr nav.nav .dd.mega-dd { position: static !important; }' +
      'header.hdr nav.nav .dd.mega-dd > .ddm {' +
        'position: fixed !important;' +
        'top: var(--id-hdr-bottom, 74px) !important;' +
        'left: 50% !important;' +
        'right: auto !important;' +
        'transform: translateX(-50%) !important;' +
        'width: min(1060px, calc(100vw - 32px)) !important;' +
        'max-width: min(1060px, calc(100vw - 32px)) !important;' +
        'max-height: calc(100vh - 92px) !important;' +
        'overflow-y: auto !important;' +
        'grid-template-columns: repeat(3, minmax(0, 1fr)) !important;' +
        'gap: 8px 14px !important;' +
        'padding: 20px 22px !important;' +
        'margin-top: 0 !important;' +
        'border-radius: 16px !important;' +
        'box-shadow: 0 20px 48px rgba(15, 23, 42, 0.12), 0 2px 8px rgba(15, 23, 42, 0.05) !important;' +
        'background: #ffffff !important;' +
        'pointer-events: auto !important;' +
        'z-index: 10000 !important;' +
      '}' +
      'header.hdr nav.nav .dd.mega-dd:hover > .ddm,' +
      'header.hdr nav.nav .dd.mega-dd.dd-open > .ddm,' +
      'header.hdr nav.nav .dd.mega-dd:focus-within > .ddm {' +
        'display: grid !important;' +
      '}' +
      'header.hdr nav.nav .dd.mega-dd.cols-4 > .ddm {' +
        'grid-template-columns: repeat(4, minmax(0, 1fr)) !important;' +
      '}' +
      'header.hdr nav.nav .ddm a:hover {' +
        'background: #f8fafc !important;' +
      '}' +
    '}' +

    /* Mobile Sidebar Accordion */
    '@media (max-width: 960px) {' +
      'header.hdr .hdr-cta-btn { display: none !important; }' +
      'header.hdr nav.nav .dd {' +
        'width: 100% !important;' +
        'display: block !important;' +
      '}' +
      'header.hdr nav.nav .dd > a {' +
        'display: flex !important;' +
        'align-items: center !important;' +
        'justify-content: space-between !important;' +
        'width: 100% !important;' +
        'font-size: 13px !important;' +
        'font-weight: 700 !important;' +
        'text-transform: uppercase !important;' +
        'letter-spacing: 0.05em !important;' +
        'cursor: pointer !important;' +
      '}' +
      'header.hdr nav.nav .dd > .ddm {' +
        'position: static !important;' +
        'transform: none !important;' +
        'width: 100% !important;' +
        'max-width: 100% !important;' +
        'max-height: none !important;' +
        'box-shadow: none !important;' +
        'border: none !important;' +
        'background: #f8fafc !important;' +
        'border-radius: 10px !important;' +
        'padding: 6px 8px !important;' +
        'margin: 4px 0 8px 0 !important;' +
        'display: none !important;' +
      '}' +
      'header.hdr nav.nav .dd.mob-open > .ddm {' +
        'display: flex !important;' +
        'flex-direction: column !important;' +
        'gap: 2px !important;' +
      '}' +
      'header.hdr nav.nav .dd > .ddm a {' +
        'padding: 8px 10px !important;' +
        'font-size: 13.5px !important;' +
      '}' +
    '}';
  document.head.appendChild(style);
}

// ============================================================
// HEADER & FOOTER ENHANCEMENT ACROSS ALL PAGES
// ============================================================
(function(){
  ensureGlobalHeaderShell();
  injectDropdownStyles();

  var hdr = document.querySelector('header.hdr');
  var topbar = document.querySelector('.topbar');
  var hdrWrap = hdr ? hdr.querySelector('.wrap') : null;

  function syncHeaderBottom(){
    if(!hdr) return;
    var rect = hdr.getBoundingClientRect();
    var bottomPx = Math.max(58, Math.round(rect.bottom));
    document.documentElement.style.setProperty('--id-hdr-bottom', bottomPx + 'px');
  }
  syncHeaderBottom();
  window.addEventListener('resize', syncHeaderBottom);

  var lastScrollY = window.scrollY || window.pageYOffset || 0;
  var scrollTicking = false;

  function handleHeaderScroll(){
    if(!hdr){
      scrollTicking = false;
      return;
    }
    var currentY = window.scrollY || window.pageYOffset || 0;
    var hdrHeight = hdr.offsetHeight || 74;
    var hasOpenMenu = !!hdr.querySelector('.dd.dd-open, .dd.mob-open');

    if(currentY <= hdrHeight || hasOpenMenu){
      hdr.classList.remove('hdr-hidden');
      if(topbar) topbar.classList.remove('topbar-hidden');
    } else if(currentY > lastScrollY + 4){
      hdr.classList.add('hdr-hidden');
      if(topbar) topbar.classList.add('topbar-hidden');
    } else if(currentY < lastScrollY - 4){
      hdr.classList.remove('hdr-hidden');
      if(topbar) topbar.classList.remove('topbar-hidden');
    }

    lastScrollY = Math.max(0, currentY);
    syncHeaderBottom();
    scrollTicking = false;
  }

  window.addEventListener('scroll', function(){
    if(!scrollTicking){
      scrollTicking = true;
      window.requestAnimationFrame(handleHeaderScroll);
    }
  }, { passive: true });

  var hdrLogo = document.querySelector('header.hdr .logo');
  if(hdrLogo){
    var oldImg = hdrLogo.querySelector('img');
    if(oldImg){
      oldImg.outerHTML = getLogoSvg(30);
    } else if(!hdrLogo.querySelector('svg')){
      hdrLogo.insertAdjacentHTML('afterbegin', getLogoSvg(30));
    }
    var hdrLabel = hdrLogo.querySelector('span');
    if(hdrLabel){
      hdrLabel.outerHTML = getBrandWordmarkHtml('#F55F08');
    } else {
      hdrLogo.insertAdjacentHTML('beforeend', getBrandWordmarkHtml('#F55F08'));
    }
  }

  var nav = document.querySelector('header.hdr nav.nav');
  if(nav){
    // 1. Remove standalone "AI Search" link from top-level header (already in Services dropdown)
    var standaloneAiLink = nav.querySelector(':scope > a[href="/services/ai-search-optimization/"]');
    if(standaloneAiLink){
      standaloneAiLink.remove();
    }

    // 2. Remove duplicate plain "Contact" link from header
    var contactLink = nav.querySelector('a[href="/contact/"]:not(.btn)');
    if(contactLink){
      contactLink.remove();
    }

    // 3. Extract "Let's Talk" CTA button out of the center pill container onto the right side on desktop
    var ctaBtn = nav.querySelector('a.btn[href="/contact/"], a.btn');
    if(ctaBtn && hdrWrap && !hdrWrap.querySelector('.hdr-cta-btn')){
      var rightCta = ctaBtn.cloneNode(true);
      rightCta.className = 'hdr-cta-btn';
      if(nav.nextSibling){
        hdrWrap.insertBefore(rightCta, nav.nextSibling);
      } else {
        hdrWrap.appendChild(rightCta);
      }
      ctaBtn.classList.add('mob-only-cta');
      var mobCtaStyle = document.createElement('style');
      mobCtaStyle.textContent = '@media (min-width: 961px) { header.hdr nav.nav .mob-only-cta { display: none !important; } }';
      document.head.appendChild(mobCtaStyle);
    }

    // 4. Rename "Insights" to "Blogs" (keep /blog URL)
    var blogLink = nav.querySelector(':scope > a[href="/blog"]');
    if(blogLink){
      blogLink.textContent = 'Blogs';
    }

    // 5. Add all 5 new B2B SaaS service pages to the Services dropdown
    var servicesDd = nav.querySelector('.dd');
    if(servicesDd){
      servicesDd.classList.add('services-dd');
      var servicesMenu = servicesDd.querySelector('.ddm');
      if(servicesMenu){
        NEW_SAAS_SERVICES.forEach(function(s){
          if(!servicesMenu.querySelector('a[href="' + s.url + '"]')){
            var a = document.createElement('a');
            a.href = s.url;
            a.textContent = s.name;
            servicesMenu.appendChild(a);
          }
        });
      }
    }

    // 6. Inject "Free Resources" dropdown (Playbooks)
    if(FREE_RESOURCES.length && !nav.querySelector('.free-resources-dd')){
      var resDd = document.createElement('div');
      resDd.className = 'dd free-resources-dd';
      var resTop = document.createElement('a');
      resTop.href = '/free-resources/';
      resTop.innerHTML = 'Free Resources &#9662;';
      var resMenu = document.createElement('div');
      resMenu.className = 'ddm';
      FREE_RESOURCES.forEach(function(r){
        var a = document.createElement('a');
        a.href = r.url;
        a.textContent = r.name;
        resMenu.appendChild(a);
      });
      resDd.appendChild(resTop);
      resDd.appendChild(resMenu);

      if(blogLink){
        nav.insertBefore(resDd, blogLink);
      } else {
        nav.appendChild(resDd);
      }
    }

    // 7. Inject "Free Tools" dropdown
    if(FREE_TOOLS.length && !nav.querySelector('.free-tools-dd')){
      var dd = document.createElement('div');
      dd.className = 'dd free-tools-dd';
      var topLink = document.createElement('a');
      topLink.href = '/free-tools/';
      topLink.innerHTML = 'Free Tools &#9662;';
      var menu = document.createElement('div');
      menu.className = 'ddm';
      FREE_TOOLS.forEach(function(t){
        var a = document.createElement('a');
        a.href = t.url;
        a.textContent = t.name;
        menu.appendChild(a);
      });
      var allLink = document.createElement('a');
      allLink.href = '/free-tools/';
      allLink.innerHTML = '<b>All free tools &rarr;</b>';
      menu.appendChild(allLink);

      dd.appendChild(topLink);
      dd.appendChild(menu);

      if(blogLink){
        nav.insertBefore(dd, blogLink);
      } else {
        nav.appendChild(dd);
      }
    }

    // 8. Inject "About" dropdown right between Free Tools and Blogs
    if(ABOUT_PAGES.length && !nav.querySelector('.about-dd')){
      var aboutDd = document.createElement('div');
      aboutDd.className = 'dd about-dd';
      var aboutTop = document.createElement('a');
      aboutTop.href = ABOUT_PAGES[0].url;
      aboutTop.innerHTML = 'About &#9662;';
      var aboutMenu = document.createElement('div');
      aboutMenu.className = 'ddm';
      ABOUT_PAGES.forEach(function(item){
        var a = document.createElement('a');
        a.href = item.url;
        a.textContent = item.name;
        aboutMenu.appendChild(a);
      });
      aboutDd.appendChild(aboutTop);
      aboutDd.appendChild(aboutMenu);

      if(blogLink){
        nav.insertBefore(aboutDd, blogLink);
      } else {
        nav.appendChild(aboutDd);
      }
    }

    // 9. Convert tall dropdowns into horizontal mega-menus, add icons, & wire hover/mobile behavior
    var tints = [
      { bg: '#e8f1fb', fg: '#3b82f6' },
      { bg: '#f6ebe7', fg: '#b45349' },
      { bg: '#eaf5e4', fg: '#4d9a48' },
      { bg: '#eeeafc', fg: '#7c5cc4' },
      { bg: '#fff3eb', fg: '#F55F08' }
    ];

    var allDropdowns = [].slice.call(nav.querySelectorAll('.dd'));

    allDropdowns.forEach(function(ddEl){
      var ddm = ddEl.querySelector('.ddm');
      var topAnchor = ddEl.querySelector(':scope > a');
      if(!ddm || !topAnchor) return;

      var topText = topAnchor.textContent || '';
      var isLocationDd = topText.toLowerCase().indexOf('location') !== -1;
      var links = ddm.querySelectorAll('a');

      if(links.length >= 6){
        ddEl.classList.add('mega-dd');
        if(links.length >= 13){
          ddEl.classList.add('cols-4');
        }
      }

      links.forEach(function(link, idx){
        var existingIco = link.querySelector('.dd-ico');
        var t = tints[idx % tints.length];
        var labelText = link.textContent.trim();
        var hrefAttr = link.getAttribute('href') || '';
        var svgMarkup = getContextualIcon(labelText, hrefAttr, isLocationDd);

        if(existingIco){
          existingIco.style.background = t.bg;
          existingIco.style.color = t.fg;
          existingIco.innerHTML = svgMarkup;
        } else {
          var ico = document.createElement('span');
          ico.className = 'dd-ico';
          ico.style.background = t.bg;
          ico.style.color = t.fg;
          ico.innerHTML = svgMarkup;
          link.insertBefore(ico, link.firstChild);
        }
      });

      var closeTimer = null;

      function openDropdown(){
        if(window.innerWidth <= 960) return;
        if(hdr) hdr.classList.remove('hdr-hidden');
        syncHeaderBottom();
        if(closeTimer){ clearTimeout(closeTimer); closeTimer = null; }
        allDropdowns.forEach(function(other){
          if(other !== ddEl) other.classList.remove('dd-open');
        });
        ddEl.classList.add('dd-open');
      }

      function scheduleCloseDropdown(){
        if(window.innerWidth <= 960) return;
        if(closeTimer){ clearTimeout(closeTimer); }
        closeTimer = setTimeout(function(){
          ddEl.classList.remove('dd-open');
        }, 220);
      }

      ddEl.addEventListener('mouseenter', openDropdown);
      ddEl.addEventListener('mouseleave', scheduleCloseDropdown);
      ddm.addEventListener('mouseenter', openDropdown);
      ddm.addEventListener('mouseleave', scheduleCloseDropdown);

      topAnchor.addEventListener('click', function(ev){
        if(window.innerWidth <= 960){
          if(!ddEl.classList.contains('mob-open')){
            ev.preventDefault();
            ev.stopPropagation();
            allDropdowns.forEach(function(other){
              if(other !== ddEl) other.classList.remove('mob-open');
            });
            ddEl.classList.add('mob-open');
          }
        }
      });
    });

    syncHeaderBottom();
  }

  // Upgrade Footer with Review Stickers -> Listicle Wordmark Badges -> Security/DMCA Seals -> Brand Logo
  var ftr = document.querySelector('footer.ftr');
  if(ftr){
    var stickersHtml = REVIEW_BADGES.map(function(b){
      return '<a class="ftr-sticker" href="' + b.url + '" target="_blank" rel="noopener noreferrer" aria-label="' + b.name + '">' +
        '<span class="ftr-sticker-badge" style="background:' + b.bg + ';color:' + b.fg + ';">' + b.mark + '</span>' +
        '<span class="ftr-sticker-meta"><span class="ftr-sticker-name">' + b.name + '</span><span class="ftr-sticker-sub">' + b.sub + '</span></span>' +
      '</a>';
    }).join('');

    var listicleBadgesHtml = LISTICLE_BADGES.map(function(b){
      return '<a class="ftr-listicle-badge" href="' + b.url + '" target="_blank" rel="noopener noreferrer" aria-label="' + b.name + ' — ' + b.sub + '" title="' + b.titleAttr + '">' +
        '<span class="ftr-listicle-wm">' + b.wordmarkSvg + '</span>' +
        '<span class="ftr-listicle-sub">' + b.sub + '</span>' +
      '</a>';
    }).join('');

    var trustSealsHtml =
      '<div class="ftr-trust-seals">' +
        '<div class="ftr-seal-block">' +
          '<span class="ftr-seal-lbl">We are secured by:</span>' +
          '<div class="ftr-cf-badge" aria-label="Secured by Cloudflare">' +
            '<svg width="112" height="32" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
              '<path d="M98.4 22.8H60.2C59.8 22.8 59.5 22.4 59.6 22C60.4 18.8 63.3 16.5 66.7 16.5C67.1 16.5 67.5 16.5 67.9 16.6C69.6 12.1 74 8.9 79.1 8.9C85.5 8.9 90.8 13.9 91.2 20.2C92.1 19.7 93.2 19.4 94.3 19.4C97.5 19.4 100.1 21.8 100.4 24.9C100.4 25.1 100.2 25.3 100 25.3H98.4V22.8Z" fill="#F38020"/>' +
              '<path d="M103.5 18.6C103.2 18.6 102.9 18.6 102.6 18.7C102.4 18.7 102.3 18.9 102.2 19.1L101.3 22.2C100.9 23.5 101.1 24.7 101.8 25.4C102.4 26 103.4 26.4 104.6 26.4H109.7C110.1 26.4 110.4 26.1 110.5 25.7C110.9 24.4 110.7 23.2 110 22.5C109.4 21.9 108.4 21.5 107.2 21.5L103.5 18.6Z" fill="#FAAD3F"/>' +
              '<text x="0" y="37" fill="#FFFFFF" font-family="Inter, system-ui, -apple-system, sans-serif" font-weight="800" font-size="11.5" letter-spacing="0.16em">CLOUDFLARE</text>' +
            '</svg>' +
          '</div>' +
        '</div>' +
        '<div class="ftr-seal-block">' +
          '<span class="ftr-seal-lbl">We are protected by:</span>' +
          '<a href="//www.dmca.com/Protection/Status.aspx?ID=36622459-429b-4d30-8dd6-8e6d0fbbbb8b" title="DMCA.com Protection Status" class="dmca-badge" target="_blank" rel="noopener noreferrer">' +
            '<img src="https://images.dmca.com/Badges/dmca_protected_sml_120a.png?ID=36622459-429b-4d30-8dd6-8e6d0fbbbb8b" alt="DMCA.com Protection Status" />' +
          '</a>' +
        '</div>' +
      '</div>';

    var socialsHtml = SOCIALS.map(function(s){
      return '<a class="ftr-soc-btn" href="' + s.url + '" target="_blank" rel="noopener noreferrer" aria-label="' + s.name + '" title="' + s.name + '">' + s.svg + '</a>';
    }).join('');

    var newSaasLinksHtml = NEW_SAAS_SERVICES.map(function(s){
      return '<a href="' + s.url + '">' + s.name + '</a>';
    }).join('');

    var resourcesLinksHtml = FREE_RESOURCES.map(function(r){
      return '<a href="' + r.url + '">' + r.name + '</a>';
    }).join('');

    var toolsLinksHtml = FREE_TOOLS.map(function(t){
      return '<a href="' + t.url + '">' + t.name + '</a>';
    }).join('') + '<a href="/free-tools/" style="color:#fff;font-weight:600;">All free tools &rarr;</a>';

    var aboutLinksHtml = ABOUT_PAGES.map(function(item){
      return '<a href="' + item.url + '">' + item.name + '</a>';
    }).join('');

    ftr.innerHTML =
      '<div class="wrap">' +
        '<div class="fg">' +
          '<div>' +
            '<p style="color:#d8e2e7;font-size:15px;max-width:320px;">Indian Digitals is a digital marketing agency that helps growing businesses get more leads and more revenue. We do it with SEO, content, design, and AI search, so your growth is easy to see and track.</p>' +
            '<p>&#128233; <a href="mailto:contact@indiandigitals.com">contact@indiandigitals.com</a><br>' +
            '&#128222; <a href="tel:+919451300365">+91 9451300365</a><br>' +
            '&#128222; <a href="tel:+919455536550">+91 9455536550</a></p>' +
            '<div class="ftr-stickers">' + stickersHtml + '</div>' +
            '<div class="ftr-listicle-badges">' + listicleBadgesHtml + '</div>' +
            trustSealsHtml +
            '<a class="ftr-left-logo" href="/" aria-label="Indian Digitals home">' +
              getLogoSvg(30) +
              getBrandWordmarkHtml('#F55F08') +
            '</a>' +
          '</div>' +
          '<div class="ftr-col-div">' +
            '<span class="ftr-pill">Services</span>' +
            '<a href="/services/website-development/">Website Development</a>' +
            '<a href="/services/seo-services/">Search Engine Optimization (SEO)</a>' +
            '<a href="/services/local-seo-google-business-profile/">Local SEO &amp; Google Business Profile</a>' +
            '<a href="/services/ai-search-optimization/">AI Search Optimization (GEO, AEO, LLMO)</a>' +
            '<a href="/services/paid-media-management/">Paid Media Management</a>' +
            '<a href="/services/social-media-marketing/">Social Media Marketing</a>' +
            '<a href="/services/linkedin-strategy-ghostwriting/">LinkedIn Strategy &amp; Executive Ghostwriting</a>' +
            newSaasLinksHtml +
            '<a href="/services/" style="color:#fff;font-weight:600;">All services &rarr;</a>' +
          '</div>' +
          '<div class="ftr-col-div">' +
            '<span class="ftr-pill">Free Resources</span>' +
            resourcesLinksHtml +
            '<div style="margin-top:22px;"><span class="ftr-pill">Free Tools</span></div>' +
            toolsLinksHtml +
            '<div style="margin-top:22px;"><span class="ftr-pill">Explore</span></div>' +
            '<a href="' + ABOUT_PAGES[0].url + '">About</a>' +
            aboutLinksHtml +
            '<a href="/industries/">Industries</a>' +
            '<a href="/locations/">Locations</a>' +
            '<a href="/blog">Blogs</a>' +
            '<a href="/contact/">Contact</a>' +
            '<a href="/privacy-policy/">Privacy Policy</a>' +
            '<a href="/terms-of-engagement/">Terms of Engagement</a>' +
          '</div>' +
          '<div class="ftr-col-div">' +
            '<span class="ftr-pill">Offices</span>' +
            '<a href="/digital-marketing-agency-in-noida/">Noida</a>' +
            '<a href="/digital-marketing-agency-in-varanasi/">Varanasi</a>' +
            '<a href="/digital-marketing-agency-in-ahmedabad/">Ahmedabad</a>' +
            '<a href="/digital-marketing-agency-in-prayagraj/">Prayagraj</a>' +
            '<div style="margin-top:22px;"><span class="ftr-pill">Follow Us</span></div>' +
            '<div class="ftr-socials">' + socialsHtml + '</div>' +
            '<p style="font-size:13px;color:#83929a;">10+ years guiding B2B, SaaS, and local market leaders across Google Search and AI answer engines.</p>' +
          '</div>' +
        '</div>' +
        '<p class="ftr-copy-center">&copy; Indian Digitals 2026. All rights reserved.</p>' +
        '<span class="ftr-giant-wordmark" aria-hidden="true">Indian<b>Digitals</b></span>' +
      '</div>';

    // Load DMCA Badge Helper script dynamically (since innerHTML <script> tags don't execute)
    if(!document.querySelector('script[src*="DMCABadgeHelper.min.js"]')){
      var dmcaScript = document.createElement('script');
      dmcaScript.src = 'https://images.dmca.com/Badges/DMCABadgeHelper.min.js';
      dmcaScript.async = true;
      document.body.appendChild(dmcaScript);
    }
  }
})();

// Compact WhatsApp popup across all pages
try{
  var p=document.getElementById('wapop');
  if(p){
    var existingLink = p.querySelector('a');
    var waHref = existingLink ? existingLink.getAttribute('href') : 'https://wa.me/919451300365?text=Hi%20Indian%20Digitals%2C%20I%27d%20like%20to%20grow%20my%20business.';
    p.innerHTML = '<button aria-label="Close" onclick="this.parentNode.hidden=true;sessionStorage.setItem(\'wapop\',\'1\')">&times;</button><b>Get your brand more business</b><a href="' + waHref + '" target="_blank" rel="noopener noreferrer">Chat with us on WhatsApp.</a>';
    if(!sessionStorage.getItem('wapop')){
      setTimeout(function(){p.hidden=false;},4000);
    }
  }
}catch(e){}

// Web3Forms AJAX
document.querySelectorAll('.eform').forEach(function(f){
  f.addEventListener('submit',async function(ev){
    ev.preventDefault();
    var m=f.querySelector('.fmsg'),b=f.querySelector('button'),d=new FormData(f);
    var ok=d.get('name')&&d.get('message')&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.get('email')||'');
    if(!ok){m.textContent='Please fill in all required fields with a valid email.';m.style.color='#c0392b';return;}
    b.disabled=true;b.textContent='Sending...';
    try{
      var r=await fetch(f.action,{method:'POST',body:d,headers:{Accept:'application/json'}}),j=await r.json();
      if(r.ok&&j.success){f.reset();m.textContent='Thanks! Your enquiry has been received.';m.style.color='#1a8a4a';}else throw 0;
    }catch(x){m.innerHTML='Something went wrong. Please email <a href="mailto:contact@indiandigitals.com">contact@indiandigitals.com</a>.';m.style.color='#c0392b';}
    b.disabled=false;b.textContent='Send Enquiry';
  });
});

// Recent blog posts on homepage & service pages (Live pull of latest 4 published posts)
var box=document.getElementById('blogs');
if(box){
  var feeds=['/blog/rss/','/blog/rss.xml','/blog/feed/','/blog/sitemap-posts.xml'];
  (async function(){
    for(var i=0;i<feeds.length;i++){
      try{
        var r=await fetch(feeds[i]);if(!r.ok)continue;
        var x=new DOMParser().parseFromString(await r.text(),'text/xml');
        var it=[].slice.call(x.querySelectorAll('item,entry')).slice(0,4);
        if(!it.length)continue;
        box.innerHTML='';
        it.forEach(function(n, idx){
          var t=(n.querySelector('title')||{}).textContent||'';
          var l=(n.querySelector('link')||{}).textContent||(n.querySelector('link')||{getAttribute:function(){return''}}).getAttribute('href');
          var rawDesc=(n.querySelector('description,summary')||{}).textContent||'';
          var ds=rawDesc.replace(/<[^>]+>/g,'').trim().slice(0,125);
          var pubRaw=(n.querySelector('pubDate,published,updated')||{}).textContent||'';
          var dateStr='';
          if(pubRaw){
            var dObj=new Date(pubRaw);
            if(!isNaN(dObj.getTime())){
              dateStr=dObj.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
            }
          }
          var a=document.createElement('a');
          a.className='insight-card';
          a.href=l.replace(/^https?:\/\/[^/]+/,'');
          a.innerHTML=
            '<div>' +
              '<div class="insight-meta">' +
                '<span class="insight-tag">Blog 0' + (idx + 1) + '</span>' +
                (dateStr ? '<span class="insight-date">' + dateStr + '</span>' : '') +
              '</div>' +
              '<h3></h3>' +
              '<p></p>' +
            '</div>' +
            '<div class="insight-foot">' +
              '<span>Read article</span>' +
              '<span class="insight-arrow">&rarr;</span>' +
            '</div>';
          a.querySelector('h3').textContent=t;
          a.querySelector('p').textContent=ds+(ds?'...':'');
          box.appendChild(a);
        });
        return;
      }catch(e){}
    }
  })();
}
})();
