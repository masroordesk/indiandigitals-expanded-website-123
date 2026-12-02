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
// VERIFIED REVIEW & DIRECTORY STICKERS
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
// HEADER & FOOTER ENHANCEMENT ACROSS ALL PAGES
// ============================================================
(function(){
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

    // 2. Remove duplicate plain "Contact" link from header (keep "Let's Talk" button)
    var contactLink = nav.querySelector('a[href="/contact/"]:not(.btn)');
    if(contactLink){
      contactLink.remove();
    }

    // 3. Rename "Insights" to "Blogs" (keep /blog URL)
    var blogLink = nav.querySelector(':scope > a[href="/blog"]');
    if(blogLink){
      blogLink.textContent = 'Blogs';
    }

    // 4. Add all 5 new B2B SaaS service pages to the Services dropdown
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

    // 5. Inject "Free Resources" dropdown (Playbooks)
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

    // 6. Inject "Free Tools" dropdown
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

    // 7. Inject "About" dropdown right between Free Tools and Blogs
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

    // 8. Add soft-tinted icon badges to all dropdown items
    var tints = [
      { bg: '#eef4ff', fg: '#2563eb', sym: '&#9673;' },
      { bg: '#fff3eb', fg: '#F55F08', sym: '&#9670;' },
      { bg: '#ecfdf5', fg: '#059669', sym: '&#9672;' },
      { bg: '#f5f3ff', fg: '#7c3aed', sym: '&#10022;' },
      { bg: '#fef2f2', fg: '#dc2626', sym: '&#9656;' }
    ];
    nav.querySelectorAll('.ddm a').forEach(function(link, idx){
      if(!link.querySelector('.dd-ico')){
        var t = tints[idx % tints.length];
        var ico = document.createElement('span');
        ico.className = 'dd-ico';
        ico.style.background = t.bg;
        ico.style.color = t.fg;
        ico.innerHTML = t.sym;
        link.insertBefore(ico, link.firstChild);
      }
    });
  }

  // Upgrade Footer with Services, Industries, Locations, Free Resources, Free Tools, About, Blogs
  var ftr = document.querySelector('footer.ftr');
  if(ftr){
    var stickersHtml = REVIEW_BADGES.map(function(b){
      return '<a class="ftr-sticker" href="' + b.url + '" target="_blank" rel="noopener noreferrer" aria-label="' + b.name + '">' +
        '<span class="ftr-sticker-badge" style="background:' + b.bg + ';color:' + b.fg + ';">' + b.mark + '</span>' +
        '<span class="ftr-sticker-meta"><span class="ftr-sticker-name">' + b.name + '</span><span class="ftr-sticker-sub">' + b.sub + '</span></span>' +
      '</a>';
    }).join('');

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
        '<div class="ftr-bottom">' +
          '<a class="ftr-brand-lg" href="/" aria-label="Indian Digitals home">' +
            getLogoSvg(34) +
            getBrandWordmarkHtml('#F55F08') +
          '</a>' +
          '<p class="copy">&copy; Indian Digitals 2026. All rights reserved.</p>' +
        '</div>' +
      '</div>';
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
