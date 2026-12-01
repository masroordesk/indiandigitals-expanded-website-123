(function(){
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

// Inject "Free Tools" dropdown into Header & section/phone into Footer on every page
(function(){
  var nav = document.querySelector('header.hdr nav.nav');
  if(nav){
    // Remove duplicate plain "Contact" link from header (keep "Let's Talk" button)
    var contactLink = nav.querySelector('a[href="/contact/"]:not(.btn)');
    if(contactLink){
      contactLink.remove();
    }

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

      // Insert right before "Insights" or "Let's Talk"
      var refLink = nav.querySelector('a[href="/blog"]') || nav.querySelector('a[href="/contact/"]');
      if(refLink){
        nav.insertBefore(dd, refLink);
      } else {
        nav.appendChild(dd);
      }
    }
  }

  // Footer Phone Number Update (shows both +91 94513 00365 and +91 94555 36550 across all pages)
  var ftrTel = document.querySelector('footer.ftr a[href^="tel:"]');
  if(ftrTel && ftrTel.parentNode && !ftrTel.parentNode.querySelector('.ftr-tel-added')){
    var currentHref = ftrTel.getAttribute('href');
    var secondHref = currentHref === 'tel:+919455536550' ? 'tel:+919451300365' : 'tel:+919455536550';
    var secondText = currentHref === 'tel:+919455536550' ? '+91 94513 00365' : '+91 94555 36550';

    var sep = document.createElement('span');
    sep.className = 'ftr-tel-added';
    sep.innerHTML = ' &bull; ';

    var secondLink = document.createElement('a');
    secondLink.href = secondHref;
    secondLink.textContent = secondText;

    ftrTel.parentNode.insertBefore(sep, ftrTel.nextSibling);
    ftrTel.parentNode.insertBefore(secondLink, sep.nextSibling);
  }

  // Footer Section (adds "Free Tools" under the Company column)
  var ftrGrid = document.querySelector('footer.ftr .fg');
  if(FREE_TOOLS.length && ftrGrid && !ftrGrid.querySelector('.free-tools-ftr')){
    var cols = ftrGrid.children;
    var targetCol = cols.length >= 3 ? cols[2] : cols[cols.length - 1];
    if(targetCol){
      var h4 = document.createElement('h4');
      h4.className = 'free-tools-ftr';
      h4.style.marginTop = '18px';
      h4.textContent = 'Free Tools';
      targetCol.appendChild(h4);
      FREE_TOOLS.forEach(function(t){
        var a = document.createElement('a');
        a.href = t.url;
        a.textContent = t.name;
        targetCol.appendChild(a);
      });
    }
  }
})();

// WhatsApp popup
try{if(!sessionStorage.getItem('wapop')){setTimeout(function(){var p=document.getElementById('wapop');if(p)p.hidden=false;},4000);}}catch(e){}
// Web3Forms AJAX (same endpoint and access key as the original site)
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
// Recent blog posts on homepage (reads the feed of the blog served at /blog)
var box=document.getElementById('blogs');
if(box){
  var feeds=['/blog/rss/','/blog/rss.xml','/blog/feed/','/blog/sitemap-posts.xml'];
  (async function(){
    for(var i=0;i<feeds.length;i++){
      try{
        var r=await fetch(feeds[i]);if(!r.ok)continue;
        var x=new DOMParser().parseFromString(await r.text(),'text/xml'),it=[].slice.call(x.querySelectorAll('item,entry')).slice(0,3);
        if(!it.length)continue;
        box.innerHTML='';
        it.forEach(function(n){
          var t=(n.querySelector('title')||{}).textContent||'',l=(n.querySelector('link')||{}).textContent||(n.querySelector('link')||{getAttribute:function(){return''}}).getAttribute('href'),
          ds=((n.querySelector('description,summary')||{}).textContent||'').replace(/<[^>]+>/g,'').slice(0,130);
          var a=document.createElement('a');a.className='card';a.href=l.replace(/^https?:\/\/[^/]+/,'');
          a.innerHTML='<h3></h3><p></p><span>Read article &rarr;</span>';a.querySelector('h3').textContent=t;a.querySelector('p').textContent=ds+(ds?'...':'');box.appendChild(a);
        });
        return;
      }catch(e){}
    }
  })();
}
})();
