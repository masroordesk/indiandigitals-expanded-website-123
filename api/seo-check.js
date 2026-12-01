// Vercel serverless function: GET /api/seo-check?url=example.com
const dns = require('dns').promises, net = require('net');
const UA = 'IndianDigitalsSEOChecker/1.0 (+https://indiandigitals.com/free-tools/website-seo-checker/)';
const hits = new Map();
function priv(ip) {
  if (net.isIPv6(ip)) { ip = ip.toLowerCase(); return ip === '::1' || ip === '::' || /^(fc|fd|fe80)/.test(ip) || (ip.startsWith('::ffff:') && priv(ip.slice(7))); }
  const p = ip.split('.').map(Number);
  return p[0] === 10 || p[0] === 127 || p[0] === 0 || (p[0] === 169 && p[1] === 254) || (p[0] === 172 && p[1] >= 16 && p[1] <= 31) || (p[0] === 192 && p[1] === 168) || (p[0] === 100 && p[1] >= 64 && p[1] <= 127) || p[0] >= 224;
}
async function guard(u) {
  const h = u.hostname;
  if (!/^https?:$/.test(u.protocol) \vert{}\vert{} h === 'localhost' \vert{}\vert{} /\.(local\vert{}internal)$/.test(h)) throw new Error('blocked');
  const ips = net.isIP(h) ? [{ address: h }] : await dns.lookup(h, { all: true });
  if (!ips.length || ips.some(i => priv(i.address))) throw new Error('blocked');
}
async function get(url, ms) {
  let u = new URL(url); const t0 = Date.now();
  for (let i = 0; i < 5; i++) {
    await guard(u);
    const ac = new AbortController(), t = setTimeout(() => ac.abort(), ms);
    try {
      const r = await fetch(u, { redirect: 'manual', signal: ac.signal, headers: { 'user-agent': UA, accept: 'text/html,*/*' } });
      const loc = r.headers.get('location');
      if (r.status >= 300 && r.status < 400 && loc) { u = new URL(loc, u); continue; }
      return { status: r.status, url: u.href, text: (await r.text()).slice(0, 1500000), ms: Date.now() - t0 };
    } finally { clearTimeout(t); }
  }
  throw new Error('redirects');
}
const attr = (tag, n) => { const m = tag.match(new RegExp(n + '\\s*=\\s*["\']([^"\']*)["\']', 'i')); return m ? m[1].trim() : ''; };
const metas = html => html.match(/<meta\b[^>]*>/gi) || [];
const meta = (html, key) => { for (const m of metas(html)) { if (attr(m, 'name').toLowerCase() === key || attr(m, 'property').toLowerCase() === key) return attr(m, 'content'); } return ''; };

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0] || 'x', now = Date.now();
  const arr = (hits.get(ip) || []).filter(t => now - t < 60000); arr.push(now); hits.set(ip, arr);
  if (arr.length > 8) return res.status(429).json({ error: 'Too many checks. Please wait a minute and try again.' });
  let raw = String(req.query.url || '').trim();
  if (!raw) return res.status(400).json({ error: 'Enter a website address.' });
  if (!/^https?:\/\//i.test(raw)) raw = 'https://' + raw;
  let page;
  try { new URL(raw); page = await get(raw, 8000); }
  catch (e) { return res.status(422).json({ error: 'We could not open that website. Check the address and try again.' }); }
  if (page.status >= 400) return res.status(422).json({ error: 'The website answered with an error (' + page.status + '). Check the address and try again.' });
  const html = page.text, final = new URL(page.url), C = [];
  const add = (group, title, status, value, tip) => C.push({ group, title, status, value, tip });
  const [rb, sm] = await Promise.all([get(final.origin + '/robots.txt', 4000).catch(() => null), get(final.origin + '/sitemap.xml', 4000).catch(() => null)]);
  const title = ((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '').replace(/\s+/g, ' ').trim();
  const desc = meta(html, 'description');
  const body = html.replace(/<(script|style|noscript)[\s\S]*?<\/\1>/gi, ' ');
  const h1s = (body.match(/<h1\b[\s\S]*?<\/h1>/gi) || []).map(h => h.replace(/<[^>]+>/g, '').trim());
  const h2n = (body.match(/<h2\b/gi) || []).length;
  const words = body.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').split(/\s+/).filter(w => /\w/.test(w)).length;
  const imgs = body.match(/<img\b[^>]*>/gi) || [], noAlt = imgs.filter(i => !attr(i, 'alt')).length;
  let inL = 0, exL = 0;
  for (const a of body.match(/<a\b[^>]*>/gi) || []) { const h = attr(a, 'href'); if (!h || /^(#|mailto:|tel:|javascript:)/i.test(h)) continue; try { new URL(h, final).hostname.replace(/^www\./, '') === final.hostname.replace(/^www\./, '') ? inL++ : exL++; } catch (e) {} }
  const links = html.match(/<link\b[^>]*>/gi) || [];
  const canon = (links.find(l => attr(l, 'rel').toLowerCase() === 'canonical') || '');
  const hasIcon = links.some(l => /icon/i.test(attr(l, 'rel')));
  const robotsMeta = meta(html, 'robots').toLowerCase();
  const ld = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]).join(' ');
  const types = [...new Set([...ld.matchAll(/"@type"\s*:\s*"([^"]+)"/g)].map(m => m[1]))];
  const okTxt = r => r && r.status === 200;

  add('On-page', 'Page title', !title ? 'fail' : title.length >= 30 && title.length <= 60 ? 'pass' : 'warn', title ? title + ' (' + title.length + ' characters)' : 'No title found', 'Aim for 30 to 60 characters. Put your main keyword near the start. The title is the blue link people see on Google.');
  add('On-page', 'Meta description', !desc ? 'fail' : desc.length >= 70 && desc.length <= 160 ? 'pass' : 'warn', desc ? desc.slice(0, 120) + (desc.length > 120 ? '...' : '') + ' (' + desc.length + ' characters)' : 'No meta description found', 'Write 70 to 160 characters that say what the page offers and why to click. It shows under your title in search results.');
  add('On-page', 'Main heading (H1)', h1s.length === 1 ? 'pass' : h1s.length ? 'warn' : 'fail', h1s.length ? h1s.length + ' found: ' + h1s[0].slice(0, 80) : 'No H1 found', 'Use exactly one H1 that describes the page. It tells visitors and search engines what the page is about.');
  add('On-page', 'Subheadings (H2)', h2n >= 2 ? 'pass' : 'warn', h2n + ' found', 'Break the page into sections with H2 headings. This makes it easier to read and easier for search engines to understand.');
  add('On-page', 'Content length', words >= 300 ? 'pass' : words >= 150 ? 'warn' : 'fail', words + ' words', 'Pages with very little text struggle to rank. Cover the topic properly. Most service pages need at least 300 words.');
  add('On-page', 'Image alt text', !imgs.length || !noAlt ? 'pass' : noAlt / imgs.length > 0.3 ? 'fail' : 'warn', imgs.length ? (imgs.length - noAlt) + ' of ' + imgs.length + ' images have alt text' : 'No images found', 'Describe each image in a few words. Alt text helps people using screen readers and helps images show up in Google Images.');
  add('On-page', 'Links', inL >= 3 ? 'pass' : 'warn', inL + ' internal, ' + exL + ' external', 'Link to your other pages from this one. Internal links help visitors move around and help search engines find your pages.');
  add('Technical', 'Secure connection (HTTPS)', final.protocol === 'https:' ? 'pass' : 'fail', final.protocol === 'https:' ? 'Your site uses HTTPS' : 'Your site uses HTTP', 'Browsers warn visitors about sites without HTTPS. Google also prefers secure sites.');
  add('Technical', 'Can Google index this page?', /noindex/.test(robotsMeta) ? 'fail' : 'pass', /noindex/.test(robotsMeta) ? 'A noindex tag is blocking this page' : 'No blocking tag found', 'A noindex tag tells Google to keep the page out of search. Remove it if you want the page to rank.');
  add('Technical', 'Canonical tag', canon ? 'pass' : 'warn', canon ? attr(canon, 'href') : 'No canonical tag found', 'A canonical tag tells Google which version of a page is the main one. It prevents duplicate page problems.');
  add('Technical', 'Mobile friendly setup', meta(html, 'viewport') ? 'pass' : 'fail', meta(html, 'viewport') ? 'Viewport tag found' : 'No viewport tag found', 'Without a viewport tag, your page can look tiny on phones. Most of your visitors are on mobile.');
  add('Technical', 'Page language', /<html[^>]*\slang=/i.test(html) ? 'pass' : 'warn', /<html[^>]*\slang=/i.test(html) ? 'Language is set' : 'No language set', 'Add a lang attribute to the html tag, for example lang="en".');
  add('Technical', 'robots.txt file', okTxt(rb) && !/<html/i.test(rb.text) ? 'pass' : 'warn', okTxt(rb) && !/<html/i.test(rb.text) ? 'Found' : 'Not found', 'A robots.txt file tells search engines which parts of your site they can visit.');
  add('Technical', 'XML sitemap', okTxt(sm) && /<(urlset|sitemapindex)/i.test(sm.text) ? 'pass' : 'warn', okTxt(sm) && /<(urlset|sitemapindex)/i.test(sm.text) ? 'Found at /sitemap.xml' : 'Not found at /sitemap.xml', 'A sitemap lists your pages so search engines can find them faster. Submit it in Google Search Console.');
  add('Technical', 'Favicon', hasIcon ? 'pass' : 'warn', hasIcon ? 'Found' : 'Not found', 'The small icon shown in browser tabs and some search results.');
  add('Technical', 'Server response time', page.ms < 800 ? 'pass' : page.ms < 2000 ? 'warn' : 'fail', page.ms + ' ms', 'How fast your server sent the page. Under 800 ms is good. Slow servers hurt rankings and visitors.');
  add('Technical', 'HTML size', html.length < 300000 ? 'pass' : 'warn', Math.round(html.length / 1024) + ' KB', 'Very large pages load slowly. Remove unused code and inline scripts where you can.');
  add('Sharing', 'Open Graph tags', meta(html, 'og:title') && meta(html, 'og:image') ? 'pass' : meta(html, 'og:title') ? 'warn' : 'fail', meta(html, 'og:title') ? (meta(html, 'og:image') ? 'Title and image found' : 'Title found, image missing') : 'Not found', 'These tags control how your link looks when shared on LinkedIn, Facebook and WhatsApp.');
  add('Sharing', 'X (Twitter) card', meta(html, 'twitter:card') ? 'pass' : 'warn', meta(html, 'twitter:card') || 'Not found', 'Controls how your link looks when shared on X.');
  const blocked = okTxt(rb) ? ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended', 'CCBot'].filter(b => new RegExp('user-agent:\\s*' + b + '[^]*?disallow:\\s*/\\s*(\\n|$)', 'i').test(rb.text.split(/\n\s*\n/).find(s => new RegExp('user-agent:\\s*' + b, 'i').test(s)) || '')) : [];
  add('AI search', 'Structured data (schema)', types.length ? 'pass' : 'warn', types.length ? types.slice(0, 5).join(', ') : 'No schema found', 'Schema is code that explains your page to search engines and AI tools. Add types like Organization, Article or LocalBusiness.');
  add('AI search', 'FAQ schema', types.includes('FAQPage') ? 'pass' : 'warn', types.includes('FAQPage') ? 'Found' : 'Not found', 'Clear question and answer content is easy for AI tools to quote. Add an FAQ section and mark it up.');
  add('AI search', 'AI crawlers allowed', blocked.length ? 'warn' : 'pass', blocked.length ? 'Blocked: ' + blocked.join(', ') : 'No AI crawlers blocked', 'If robots.txt blocks AI crawlers, tools like ChatGPT and Perplexity may not see your content.');
  const pts = C.reduce((s, c) => s + (c.status === 'pass' ? 1 : c.status === 'warn' ? 0.5 : 0), 0);
  res.status(200).json({ url: page.url, score: Math.round(pts / C.length * 100), checks: C });
};
