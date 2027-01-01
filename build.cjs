const fs = require('node:fs')
const videos = fs.readFileSync('videos.txt','utf8').split(/\r?\n/)
  .map(line=>line.trim()).filter(line=>line && !line.startsWith('#'))
  .map((line,index)=>{
    const [url,fa,en,image='']=line.split('|').map(value=>value.trim())
    return {id:'clip-'+(index+1),category:'video',direct:true,url,image,
      en:[en || 'Video '+(index+1),''],fa:[fa || 'ویدیو '+(index+1),'']}
  })
const pins = require('./pins.json')
const allWork = require('./work.json').flatMap(p=>p.id==='motion' && !p.url && !p.image ? [...pins,...videos] : [p])
// Show strong real visual work first, while keeping the software portfolio prominent.
const featured = ['pin-marifat-campaign','pin-noori-creative-identity','pin-travel-facebook-cover','zuha-erp','afg-lottery','pin-swiss-typography']
const work = [...featured.map(id=>allWork.find(p=>p.id===id)).filter(Boolean),...allWork.filter(p=>!featured.includes(p.id))]
const base = 'https://nooriking.github.io/M.Sajadnoori/'
const photo = 'assets/images/sajad-optimized.webp'
const email = 'mohammadsajadnoori3@gmail.com'
const social = {GitHub:'https://github.com/Nooriking', LinkedIn:'https://www.linkedin.com/in/sajad-noori-38a124274/', Pinterest:'https://www.pinterest.com/mohammadsajadnoori/', Facebook:'https://www.facebook.com/profile.php?id=61575211502641'}
const icons={
  LinkedIn:'M3 8h4v13H3zM5 2a2.25 2.25 0 1 0 0 4.5A2.25 2.25 0 0 0 5 2M10 8h4v1.8C16 6.6 22 7 22 13v8h-4v-7c0-4-4-4-4 0v7h-4z',
  Facebook:'M14 22v-9h3l.6-3.6H14V7c0-1.2.4-2 2-2h2V2.1C17 2 16 2 15 2c-3.4 0-5 1.9-5 5v2.4H7V13h3v9z',
  GitHub:'M12 1a11 11 0 0 0-3.5 21.4c.6.1.8-.2.8-.6v-2.1c-3.1.7-3.8-1.3-3.8-1.3-.6-1.4-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.6 1.2 3.3.9.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.3-5.1-5.5 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.4.1-3 0 0 .9-.3 3 1.1a11 11 0 0 1 5.6 0c2.1-1.4 3-1.1 3-1.1.6 1.6.2 2.7.1 3 .7.8 1.1 1.8 1.1 3 0 4.2-2.6 5.2-5.1 5.5.5.4.8 1.1.8 2.2v3c0 .4.2.7.8.6A11 11 0 0 0 12 1',
  Pinterest:'M9 23c-.6-2-.2-4 .2-5.8l1-4.3c-1-2.2-.3-5.5 1.8-5.5 1.4 0 1.8 1.3 1.4 2.8l-1 3.6c-.5 2.8 4.8 3.8 5.2-3.2.3-7.6-11.9-7.3-11.9.2 0 1.6.7 2.5 1.2 3l-.6 2.1C1 13.8 2 2 12.3 2c11.2 0 10.2 16.6 2 16.6-1.4 0-2.5-.7-3-1.4C11 19 10.5 21.3 9 23'
}
const categories = {
  poster:['Posters','پوسترها'], print:['Print & infographics','چاپ و اینفوگرافیک'],
  erp:['ERP','سیستم‌های ERP'], web:['Websites','وب‌سایت'], software:['Software','نرم‌افزار'],
  mobile:['Mobile apps','اپلیکیشن موبایل'], logo:['Logos & branding','لوگو و برند'], video:['Video','ویدیو'],
  tips:['Design tips','نکات دیزاین']
}
const designTypes = new Set(['poster','print','logo','video','tips'])
const {contactForm,feedbackForm} = require('./portfolio-forms.cjs')
const {achievementSection,learningSection} = require('./achievements.cjs')
const drawings = {
  tips:'M27 18H133V102H27ZM45 38H115M45 56H90M45 74H110',
  erp:'M20 100V20H140V100ZM20 40H140M40 83V66H51V83ZM72 83V55H83V83ZM104 83V48H115V83Z',
  web:'M13 19H147V101H13ZM13 39H147M26 29H29M37 29H40M63 56L46 70L63 84M97 56L114 70L97 84M86 52L74 88',
  software:'M16 30H144V49A11 11 0 0 0 144 71V90H16V71A11 11 0 0 0 16 49ZM102 30V42M102 55V65M102 78V90M46 60L56 70L77 49',
  logo:'M80 9L134 100H26ZM80 9V100M110 63A30 30 0 1 1 50 63A30 30 0 1 1 110 63',
  mobile:'M60 6H100Q110 6 110 16V104Q110 114 100 114H60Q50 114 50 104V16Q50 6 60 6M73 16H87M73 103H87M50 91H110',
  video:'M18 20H142V100H18ZM18 37H142M18 83H142M67 47L93 60L67 73ZM42 20V37M118 20V37M42 83V100M118 83V100'
}
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const urls = []
const ids = new Set()
for (const p of work) {
  if (!/^[a-z0-9-]+$/.test(p.id) || ids.has(p.id) || !Object.hasOwn(categories,p.category)) throw Error(p.id)
  ids.add(p.id)
  if (p.url && new URL(p.url).protocol !== 'https:') throw Error(p.url)
  if (p.image && (!p.image.startsWith('assets/') || !fs.existsSync(p.image))) throw Error(p.image)
}
for (const lang of ['en','fa']) {
  const fa = lang === 'fa'
  const t = (en,dr) => fa ? dr : en
  const name = t('Mohammad Sajad Noori','محمد سجاد نوری')
  const role = t('Software Engineer & Brand Designer','مهندس نرم‌افزار و طراح برند')
  const desc = t('Explore web applications, ERP systems and brand identities by Mohammad Sajad Noori, a software engineer and brand designer based in Kabul, Afghanistan.','نمونه‌کارهای محمد سجاد نوری (سجاد نوری)، مهندس نرم‌افزار و طراح برند در کابل، افغانستان. توسعهٔ وب‌سایت، سیستم‌های ERP، اپلیکیشن موبایل، طراحی لوگو و ویدیو.')
  const label = k => t(...categories[k])
  const filterList = [['all',t('All','همه')],['design',t('Graphic design & motion','دیزاین و موشن')],['development',t('Software & web','نرم‌افزار و وب')],...Object.keys(categories).map(k=>[k,label(k)])]
  const prefix = fa ? 'fa/' : ''
  const sections = {work:t('Projects','نمونه‌کارها'), about:t('About','معرفی'), services:t('Services','خدمات'),experience:t('Experience','تجربه'),reviews:t('Reviews','نظرات'), notes:t('Blog','نوشته‌ها'), contact:t('Contact','تماس')}
  const reviews = require('./reviews.json')
  const person = {'@type':'Person','@id':base+'#person',name, alternateName:['Sajad Noori','سجاد نوری',t('محمد سجاد نوری','Mohammad Sajad Noori')],jobTitle:role,image:base+photo,url:base+prefix,sameAs:Object.values(social),
    homeLocation:{'@type':'City',name:t('Kabul','کابل'),containedInPlace:{'@type':'Country',name:t('Afghanistan','افغانستان')}},
    alumniOf:{'@type':'CollegeOrUniversity',name:t('Kabul University','دانشگاه کابل')},
    knowsAbout:fa?['طراحی گرافیک','طراحی لوگو','هویت بصری','موشن گرافیک','توسعه وب','سیستم‌های ERP']:['Graphic design','Logo design','Brand identity','Motion graphics','Web development','ERP software']}
  function page(path,title,summary,body,entity,cover=photo) {
    const dir = prefix+path
    const root = '../'.repeat(dir.split('/').length-1) || './'
    const home = path ? root+prefix+'index.html' : ''
    const url = base+dir
    const links=Object.entries({LinkedIn:social.LinkedIn,GitHub:social.GitHub,Pinterest:social.Pinterest,Facebook:social.Facebook}).map(([network,href])=>{
      const text=network
      return `<a href="${esc(href)}" target="_blank" rel="noopener" title="${text}" aria-label="${text}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${icons[network]}"/></svg><span>${text}</span></a>`
    }).join('')
    urls.push(url)
    fs.mkdirSync(dir || '.',{recursive:true})
    fs.writeFileSync(dir+'index.html',`<!doctype html>
<html lang="${lang}" dir="${t('ltr','rtl')}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(summary)}">
<meta name="author" content="${name}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:locale" content="${t('en_US','fa_AF')}">
<meta property="og:site_name" content="${name}">
<meta name="theme-color" content="#F5FEFE">
<link rel="canonical" href="${url}">
${['en','fa','x-default'].map(l=>`<link rel="alternate" hreflang="${l}" href="${base}${l==='fa'?'fa/':''}${path}">`).join('\n')}
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(summary)}">
<meta property="og:type" content="${path?'article':'profile'}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${base+esc(cover)}">
<meta property="og:image:alt" content="${esc(title)}">
<meta name="twitter:card" content="summary_large_image">
${fa?`<link rel="preload" href="${root}assets/fonts/Dana-Medium.ttf" as="font" type="font/ttf" crossorigin>`:'<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=Space+Grotesk:wght@500;700&amp;display=swap">'}
<link rel="stylesheet" href="${root}assets/css/noori.css">
${path?'':`<script defer src="${root}assets/js/contact.js"></script>`}
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org',url,inLanguage:lang,...entity}).replaceAll('<','\\u003c')}</script>
</head>
<body>
<a class="skip-link" href="#home">${t('Skip to content','رفتن به محتوا')}</a>
<header><div class="wrap top">
<a class="brand" dir="ltr" href="${home || '#home'}"><strong>SN</strong> Sajad Noori</a>
<button class="menu" hidden aria-expanded="false" aria-controls="navigation" aria-label="${t('Menu','منو')}"><svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18"/><path d="M3 12h18"/><path d="M3 18h18"/></svg></button>
<nav id="navigation" aria-label="${t('Main navigation','منوی اصلی')}">${(path?Object.entries(sections):[['achievements',t('Achievements','دستاوردها')],...Object.entries(sections)]).map(([k,v])=>`<a href="${home}#${k}">${v}</a>`).join('')}</nav>
<a class="language" lang="${t('fa','en')}" href="${root}${fa?'':'fa/'}${path}index.html">${t('فارسی','English')}</a>
</div></header>
<script>
const menu=document.querySelector('.menu')
menu.hidden=false
const closeMenu=()=>menu.setAttribute('aria-expanded','false')
menu.onclick=()=>menu.setAttribute('aria-expanded',menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{if(!menu.contains(e.target))closeMenu()})
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))closeMenu()})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus()}
})
matchMedia('(max-width:960px)').addEventListener('change',closeMenu)
</script>
<aside class="rail" aria-label="${t('Social links','شبکه‌های اجتماعی')}" dir="ltr">
${links}
</aside>
<a class="whatsapp" href="https://wa.me/93744442863" target="_blank" rel="noopener" title="WhatsApp" aria-label="${t('Chat on WhatsApp','پیام در واتس‌اپ')}">
<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" d="M4.8 23A13 13 0 1 1 10 28L3 30Z"/><path fill="currentColor" d="M11 9q-4 3-1 8 3 5 10 7 4 0 4-4l-5-2-2 2q-4-2-5-5l2-2-2-4z"/></svg></a>
<main class="wrap" id="home">${body}</main>
<footer class="wrap" id="contact"><small>06 / ${sections.contact}</small>
<h2>${t('Let’s work together.','بیایید با هم کار کنیم.')}</h2>
<div class="contact-summary"><p>${t('Available for branding, graphic design, software development and creative collaborations.','آمادهٔ همکاری در پروژه‌های برندینگ، دیزاین، توسعهٔ نرم‌افزار و کارهای خلاقانه.')}</p>
<div class="contact-methods"><a class="contact-method" href="mailto:${email}"><small>${t('Email','ایمیل')}</small><strong dir="ltr">${email}</strong><span aria-hidden="true">↗</span></a><a class="contact-method" href="https://wa.me/93744442863" target="_blank" rel="noopener noreferrer"><small>WhatsApp</small><strong dir="ltr">+93 74 444 2863</strong><span aria-hidden="true">↗</span></a></div>
<p class="location-line"><a href="tel:+93744442863">${t('Call','تماس')}: <bdi dir="ltr">+93 74 444 2863</bdi></a> · ${t('Kabul, Afghanistan','کابل، افغانستان')}</p></div>
${path?`<div><a class="btn" href="${home}#project-form">${t('Request a project','درخواست پروژه')} ↗</a></div>`:contactForm(t,email)}
<div class="links contact-social">${links}</div></footer>
</body></html>`)
  }
  const art = (p,root) => p.image ? `<img class="cover" loading="lazy" decoding="async" src="${root+esc(p.image)}" alt="${esc(p[lang][0])}"${p.width&&p.height?` width="${p.width}" height="${p.height}"`:''}>` :
    `<div class="art ${p.category}" aria-hidden="true"><svg viewBox="0 0 160 120"><path d="${drawings[p.category]}"/></svg></div>`
  const cards = work.map(p=>{
    const [title,summary]=p[lang].map(esc)
    if(p.direct){
      const host=new URL(p.url).hostname.replace(/^www\./,'')
      const source=/(^|\.)(pin\.it|pinterest\.com)$/.test(host)?'Pinterest':host
      return `<a class="card clip" data-type="video" data-group="design" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">
<div class="preview">${art(p,fa?'../':'./')}<b aria-hidden="true">▶</b></div>
<div><small>${t('Watch','تماشا')} · <bdi>${esc(source)}</bdi> ↗</small><h3>${title}</h3></div></a>`
    }
    const path='projects/'+p.id+'/'
    const external=p.url ? `<a class="btn" href="${esc(p.url)}">${/pinterest\.|pin\.it/.test(p.url)?t('View on Pinterest','مشاهده در پینترست'):t('Open project','مشاهدهٔ پروژه')} ↗</a>` : ''
    const detail = p.url || p.image || !['apps','motion','afg-golden'].includes(p.id)
    const identity=p.id==='identity'
    const designStory=identity?`<h2>${t('Logo design in Kabul, Afghanistan','طراحی لوگو در کابل، افغانستان')}</h2>
<p>${t('I’m Mohammad Sajad Noori, a graphic designer based in Kabul. When designing a logo, I check how it reads at two scales, from a small social profile image to a large storefront sign. The mark needs to stay recognizable in a single color, too.','من محمد سجاد نوری، طراح گرافیک در کابل هستم. هنگام طراحی لوگو، خوانایی آن را در دو اندازه بررسی می‌کنم، از تصویر کوچک پروفایل شبکه‌های اجتماعی تا تابلوی بزرگ فروشگاه. نشان برند باید در نسخهٔ تک‌رنگ هم قابل تشخیص باشد.')}</p>
<h2>${t('Visual identity for social media','هویت بصری برای شبکه‌های اجتماعی')}</h2>
<p>${t('A product announcement and a short video have different layouts. I use the same type hierarchy, color palette and logo placement across both so customers can recognize the brand before reading its name.','چیدمان یک پست معرفی محصول با ویدیوی کوتاه فرق دارد. با هماهنگ کردن اندازهٔ عنوان‌ها، ترکیب رنگ و جای لوگو در هر دو قالب، مخاطب می‌تواند پیش از خواندن نام برند آن را تشخیص دهد.')}</p>
<a class="btn" href="#contact">${t('Discuss a design project','گفت‌وگو دربارهٔ پروژهٔ طراحی')}</a>`:''
    if(detail) page(path,(identity?t('Logo & Brand Identity Design in Kabul','طراحی لوگو و هویت بصری در کابل'):p[lang][0])+' | '+name,p[lang][1],`<section class="detail">
<a href="../../index.html#work">↩ ${sections.work}</a>
<h1>${title}</h1><small>${label(p.category)}</small>
${p.embed ? `<iframe class="pin-player" loading="lazy" title="${title}" src="https://assets.pinterest.com/ext/embed.html?id=${esc(p.embed)}" allowfullscreen></iframe>` : art(p,fa?'../../../':'../../')}<p>${summary}</p><div class="links project-actions">${external}<a class="btn outline" href="#contact">${t('Discuss a similar project','درخواست پروژهٔ مشابه')} ↗</a></div>${designStory}</section>`,
    {'@type':'CreativeWork',name:p[lang][0],description:p[lang][1],creator:person,...(p.image?{image:base+p.image}:{}),...(p.url?{sameAs:p.url}:{})},p.image||photo)
    const tag=detail?'a':'article'
    return `<${tag} class="card" data-type="${p.category}" data-group="${designTypes.has(p.category)?'design':'development'}" ${detail?`href="${path}index.html"`:''}>
${p.embed ? `<div class="preview">${art(p,fa?'../':'./')}<b aria-hidden="true">▶</b></div>` : art(p,fa?'../':'./')}<div><small>${label(p.category)} ${detail?'↗':''}</small><h3>${title}</h3><p class="card-summary">${summary}</p></div></${tag}>`
  }).join('\n')
  const jobs=[
    [t('Present','اکنون'),'Tezhoshan Digit Pro',t('Software development & graphic design','توسعهٔ نرم‌افزار و طراحی گرافیک'),t('Contribute to web and application development using JavaScript, React, Node.js and Laravel, alongside digital design and cohesive visual assets.','همکاری در توسعهٔ وب‌سایت و اپلیکیشن با JavaScript، React، Node.js و Laravel، در کنار دیزاین دیجیتال و هویت بصری.')],
    ['2025 – 2026','Dunya-e Moaser',t('Graphic & motion designer','طراح گرافیک و موشن'),t('Created brand identity materials, social media campaigns, print designs and motion graphics.','ساخت مواد هویت بصری، کمپین‌های شبکه‌های اجتماعی، طرح‌های چاپی و موشن گرافیک.')],
    ['2024 – 2025','X-Technologies',t('Graphic designer','طراح گرافیک'),t('Developed logo concepts, typography and color systems for consistent business communication.','توسعهٔ طرح لوگو، تایپوگرافی و سیستم رنگ برای ارتباط بصری منسجم کسب‌وکارها.')],
    ['2023 – 2024','Haqiqat Educational Center',t('Graphic design instructor','مدرس طراحی گرافیک'),t('Taught Adobe Creative Suite, layout, color, composition and visual identity through practical exercises.','آموزش Adobe Creative Suite، چیدمان، رنگ، ترکیب‌بندی و هویت بصری با تمرین‌های عملی.')],
    ['2021 – 2024',t('Kabul University','دانشگاه کابل'),t('Bachelor’s degree in Computer Science','لیسانس کمپیوتر ساینس'),t('Studies in software engineering, data structures, web technologies and database design.','تحصیل در مهندسی نرم‌افزار، ساختمان داده، تکنالوژی وب و طراحی دیتابیس.')]
  ]
  page('',name+' | '+t('Brand Designer & Software Engineer in Kabul, Afghanistan','طراح گرافیک و مهندس نرم‌افزار در کابل، افغانستان'),desc,`
<section class="hero brand-hero" aria-label="${t('Introduction','معرفی')}">
<div class="portrait"><img src="${fa?'../':'./'}${photo}" width="800" height="800" fetchpriority="high" decoding="async" alt="${name}"></div>
<div class="intro">
<div class="hero-brand"><span class="hero-mark" aria-hidden="true"><svg viewBox="0 0 104 64"><path fill="var(--sea)" d="M0 32 34 2 43 12 20 32 43 52 34 62ZM65 12 74 2 104 32 74 62 65 52 84 32Z"/><path fill="var(--paper)" d="M42 62 56 2h12L54 62z"/><rect fill="var(--sun)" x="90" y="2" width="10" height="10"/></svg></span><span dir="ltr">NOORI CREATIVE</span></div>
<h1 aria-label="${name}">${t('Mohammad Sajad','محمد سجاد')} <span>${t('Noori','نوری')}</span><b>.</b></h1>
<p class="hero-role">${role}</p>
<p class="hero-tagline">${t('Engineering precise systems. Designing meaningful brands.','ساخت سیستم‌های دقیق، طراحی برندهای معنادار.')}</p>
<small>${t('Personal portfolio','پورتفولیوی شخصی')} <i></i> ${t('Kabul, Afghanistan','کابل، افغانستان')}</small>
<div class="links"><a class="btn" href="#work">${t('View projects','دیدن نمونه‌کارها')} ↓</a>
<a class="btn outline" download="Mohammad-Sajad-Noori-CV.pdf" href="${fa?'../':'./'}Mohammad%20Sajad%20Noori%20-%20CV%20(2).pdf">${t('Download CV','دانلود رزومه')} ↓</a>
<a class="btn outline" href="#achievements">${t('My achievements','دستاوردهای من')} ↓</a></div></div>
</section>

${achievementSection(t,prefix,{total:work.length,design:work.filter(p=>designTypes.has(p.category)).length,development:work.filter(p=>!designTypes.has(p.category)).length})}



<section id="work"><small>01 / ${sections.work}</small><h2>${t('Selected work','نمونه‌کارهای منتخب')}</h2>
<p class="work-intro">${t('Explore branding, graphic design, Swiss design lessons, motion, websites and software. Each featured project opens its own detail page with the original work where available.','نمونه‌های برندینگ، دیزاین گرافیک، آموزش‌های سبک سوئیسی، موشن، وب و نرم‌افزار را بررسی کنید. نمونه‌کارهای منتخب دارای صفحهٔ جزئیات و در صورت موجود بودن لینک اصلی هستند.')}</p>
<div class="work-toolbar" hidden>
<div class="links filters" role="group" aria-label="${t('Filter projects','فیلتر نمونه‌کارها')}">${filterList.map(([k,v])=>`<button aria-pressed="${k==='all'}" data-filter="${k}">${v}</button>`).join('')}</div>
<label class="project-search">${t('Find a project','جستجوی نمونه‌کار')}<input type="search" id="project-search" maxlength="100" placeholder="${t('Search title or description…','جستجوی عنوان یا توضیحات…')}" autocomplete="off"></label>
<output class="project-count" id="project-count" aria-live="polite"></output></div>
<div class="grid work-grid" role="group" aria-label="${sections.work}">${cards}</div>
<p class="work-empty" id="work-empty" hidden>${t('No matching projects. Try another search or filter.','نمونه‌کاری مطابق جستجو یافت نشد. عبارت یا فیلتر دیگری انتخاب کنید.')}</p>
<div class="work-more"><button class="btn" id="show-more" type="button" hidden>${t('Show more projects','نمایش نمونه‌کارهای بیشتر')} ↓</button><a class="btn outline" href="https://www.pinterest.com/mohammadsajadnoori/" target="_blank" rel="noopener noreferrer">${t('View all work on Pinterest','مشاهدهٔ همهٔ نمونه‌کارها در پینترست')} ↗</a></div></section>
<section id="about"><small>02 / ${sections.about}</small><h2>${t('From code to visual identity','از کدنویسی تا هویت بصری')}</h2>
<p>${t('I’m Mohammad Sajad Noori, a graphic designer and software engineer in Kabul, Afghanistan. My design work covers','من محمد سجاد نوری، دیزاینر گرافیک و مهندس نرم‌افزار در کابل، افغانستان هستم. در کنار توسعهٔ وب، روی')} <a href="projects/identity/index.html">${t('logo design and brand identity','طراحی لوگو و هویت بصری')}</a>${t(', social media graphics and motion design.','، گرافیک شبکه‌های اجتماعی و موشن گرافیک کار می‌کنم.')}</p>
<p>${t('I’m a computer science graduate from Kabul University. My work spans PHP and JavaScript development, database design and visual communication. At Zuha Perfume, that meant working on both the online shop and the system behind the sales counter.','فارغ‌التحصیل کمپیوتر ساینس دانشگاه کابل هستم. در زمینهٔ برنامه‌نویسی با PHP و JavaScript، طراحی دیتابیس و ارتباطات بصری کار می‌کنم. برای عطر زُها هم روی فروشگاه آنلاین کار کردم و هم روی سیستمی که تیم فروش هر روز با آن کار می‌کند.')}</p></section>
<div class="tools" dir="ltr">Laravel · React · MySQL · Node.js · Figma · Illustrator</div>
<section class="services" id="services"><small>03 / ${sections.services}</small><h2>${t('What I do','چطور می‌توانم کمک کنم؟')}</h2>
<div class="track" tabindex="0" role="group" aria-label="${sections.services}">
${[
 t('Websites, online shops and mobile applications','وب‌سایت، فروشگاه آنلاین و اپلیکیشن موبایل'),
 t('ERP systems for inventory, sales and reporting','سیستم‌های مدیریت موجودی، فروش و گزارش‌دهی'),
 t('Logos, brand guidelines and motion graphics','لوگو، راهنمای هویت بصری و موشن گرافیک'),
 t('Workflow automation with n8n and AI tools','خودکارسازی کارهای تکراری با n8n و ابزارهای هوش مصنوعی')
].map((x,i)=>`<div class="service"><small dir="ltr">0${i+1}</small><h3>${x}</h3></div>`).join('')}</div></section>
<section id="experience"><small>04 / ${sections.experience}</small><h2>${t('Experience & education','سوابق کاری و تحصیلات')}</h2>
${jobs.map(([year,company,job,detail])=>`<div class="row career-row"><small dir="ltr">${year}</small><h3>${company}</h3><span>${job}</span><p class="career-detail">${detail}</p></div>`).join('')}
${learningSection(t,prefix)}</section>
<section class="reviews" id="reviews"><small>${t('Client feedback','نظر مشتریان')}</small><h2>${t('Testimonials','دیدگاه مشتریان')}</h2>
<div class="slides track" role="group" tabindex="0" aria-label="${sections.reviews}">${reviews.map(([author,quote])=>`<figure lang="en" dir="ltr"><blockquote>${esc(quote)}</blockquote><figcaption>${esc(author)}</figcaption></figure>`).join('')}</div>
<div class="controls" hidden><button aria-label="${t('Previous','قبلی')}">${t('←','→')}</button><output dir="ltr"></output><button aria-label="${t('Next','بعدی')}">${t('→','←')}</button></div>${feedbackForm(t,email)}</section>
<section id="notes"><small>05 / ${sections.notes}</small><h2>${t('Project notes','یادداشت‌های پروژه‌ها')}</h2>
<details><summary>${t('Designing an ERP for a perfume retailer','طراحی سیستم ERP برای فروشگاه عطر')}</summary><p>${t('For Zuha Perfume, I started with three questions. What is in stock? What sold today? What does the owner need to see at closing time? These questions shaped the inventory, sales and reporting modules. A useful test is to follow one perfume through all three views and check that the numbers agree.','برای عطر زُها سه پرسش مهم بود. چه مقدار عطر در انبار داریم؟ امروز چه فروختیم؟ مدیر فروشگاه در پایان روز به چه گزارشی نیاز دارد؟ این پرسش‌ها مبنای سه بخش موجودی، فروش و گزارش‌ها هستند. برای آزمایش سیستم می‌توان یک عطر را در هر سه بخش دنبال کرد و ارقام را تطبیق داد.')}</p></details>
<details><summary>${t('Where brand design meets software','وقتی طراحی برند و نرم‌افزار به هم می‌رسند')}</summary><p>${t('A brand color can work well on packaging and still make a button hard to read. When designing a store, I check the palette on the smallest product card first. The name, price and purchase action should remain easy to distinguish even when the logo is out of view.','رنگی که روی بسته‌بندی زیباست، شاید خواندن متن یک دکمه را دشوار کند. هنگام طراحی فروشگاه، ترکیب رنگ را روی کوچک‌ترین کارت محصول بررسی می‌کنم. نام، قیمت و دکمهٔ خرید باید حتی وقتی لوگو دیده نمی‌شود به آسانی قابل تشخیص باشند.')}</p></details></section>
<script>
const filters = document.querySelector('.filters')
const projectCards = [...document.querySelectorAll('#work .card')]
const matchesType=(card,key)=>key==='all'||card.dataset.type===key||card.dataset.group===key
for (const button of filters.children) {
  const key=button.dataset.filter
  const count=projectCards.filter(card=>matchesType(card,key)).length
  button.append(' · '+count.toLocaleString(document.documentElement.lang))
}
const rtl=document.documentElement.dir==='rtl'
const format=new Intl.NumberFormat(document.documentElement.lang)
const template=document.querySelector('.reviews .controls')
function carousel(track) {
  const controls=track.matches('.slides')?template:template.cloneNode(true)
  track.after(controls)
  const [prev,next]=controls.querySelectorAll('button')
  const counter=controls.querySelector('output')
  let step=1, last=0
  const current=()=>Math.min(last,Math.round(Math.abs(track.scrollLeft)/step))
  function update(){
    const value=format.format(current()+1)+' / '+format.format(last+1)
    if(counter.value!==value)counter.value=value
  }
  function measure(){
    const item=track.querySelector(':scope > :not([hidden])')
    step=item?item.getBoundingClientRect().width+(parseFloat(getComputedStyle(track).columnGap)||0):1
    last=Math.round((track.scrollWidth-track.clientWidth)/step)
    controls.hidden=!last
    update()
  }
  function go(index){
    const target=(index+last+1)%(last+1)
    track.scrollTo({left:(rtl?-1:1)*target*step})
  }
  prev.onclick=()=>go(current()-1)
  next.onclick=()=>go(current()+1)
  track.onkeydown=e=>{
    if(e.key!=='ArrowLeft' && e.key!=='ArrowRight')return
    e.preventDefault()
    go(current()+((e.key==='ArrowRight')!==rtl?1:-1))
  }
  track.addEventListener('scroll',update,{passive:true})
  new ResizeObserver(measure).observe(track)
  measure()
  return measure
}
carousel(document.querySelector('#services .track'))
carousel(document.querySelector('.slides'))
const search=document.querySelector('#project-search')
const more=document.querySelector('#show-more')
const count=document.querySelector('#project-count')
const empty=document.querySelector('#work-empty')
const toolbar=document.querySelector('.work-toolbar')
let selected='all', visible=12
const normalize=value=>value.toLocaleLowerCase(document.documentElement.lang).trim().normalize('NFKC').replace(/ي/g,'ی').replace(/ك/g,'ک')
function renderProjects(){
  const term=normalize(search.value)
  const matches=projectCards.filter(card=>matchesType(card,selected)&&(!term||normalize(card.textContent).includes(term)))
  const toShow=new Set(matches.slice(0,visible))
  for(const card of projectCards)card.hidden=!toShow.has(card)
  more.hidden=matches.length<=visible
  empty.hidden=matches.length!==0
  count.value=rtl?format.format(toShow.size)+' از '+format.format(matches.length)+' نمونه‌کار':format.format(toShow.size)+' of '+format.format(matches.length)+' projects'
}
toolbar.hidden=false
filters.addEventListener('click',event=>{
  const button=event.target.closest('[data-filter]')
  if(!button)return
  selected=button.dataset.filter
  visible=12
  for(const b of filters.children)b.setAttribute('aria-pressed',b===button)
  renderProjects()
})
search.addEventListener('input',()=>{visible=12;renderProjects()})
more.addEventListener('click',()=>{visible+=12;renderProjects()})
renderProjects()
</script>`,{'@type':'ProfilePage',mainEntity:person},'assets/images/noori-creative-cover.webp')
}
fs.writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>`  <url><loc>${url}</loc></url>`).join('\n')+'\n</urlset>\n')
