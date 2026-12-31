// Public, date-stamped proof of work. Platform analytics and CV-reported
// milestones are deliberately distinguished; Pin views are not customer counts.
const analytics = {
  monthlyViews:1912016, saves:3169, pins:203,
  snapshot:'2026-12-31', saveWindow:'2026-12-03–2026-12-29'
}
function achievementSection(t,prefix,counts) {
  const fa=prefix==='fa/'
  const cv=(fa?'../':'./')+'Mohammad%20Sajad%20Noori%20-%20CV%20(2).pdf'
  const pinterest='https://www.pinterest.com/mohammadsajadnoori/'
  const number=n=>n.toLocaleString(fa?'fa-AF':'en-US')
  const million=(analytics.monthlyViews/1e6).toLocaleString(fa?'fa-AF':'en-US',{maximumFractionDigits:2})+t('M',' میلیون')
  const stats=[
    [million,t('Monthly Pinterest views','بازدید ماهانهٔ پینترست'),t('Account snapshot · 31 Dec 2026','آمار حساب · ۳۱ دسامبر ۲۰۲۶')],
    [number(analytics.saves),t('Pinterest saves','ذخیرهٔ پین‌ها'),t('3–29 Dec 2026','۳ تا ۲۹ دسامبر ۲۰۲۶')],
    [number(analytics.pins),t('Pins on my profile','پین در پروفایل'),t('31 Dec 2026','۳۱ دسامبر ۲۰۲۶')],
    [number(counts.total),t('Portfolio entries','نمونه‌کار در پورتفولیو'),t(number(counts.design)+' design & motion · '+number(counts.development)+' software & web',number(counts.design)+' دیزاین و موشن · '+number(counts.development)+' نرم‌افزار و وب')]
  ]
  const milestones=[
    [fa?'۳+':'3+',t('Years of multidisciplinary experience','سال تجربهٔ چندرشته‌ای'),t('Software, visual design and creative communication.','نرم‌افزار، دیزاین بصری و ارتباطات خلاقانه.')],
    [fa?'۲۰+':'20+',t('Brand identity projects','پروژهٔ هویت بصری'),t('Brand identity packages at X-Technologies.','بسته‌های هویت بصری در X-Technologies.')],
    [fa?'۳۰+':'30+',t('Aspiring designers trained','شاگرد دیزاین آموزش‌دیده'),t('Hands-on design instruction at Haqiqat Educational Center.','آموزش عملی دیزاین در مرکز آموزشی حقیقت.')]
  ]
  const work=[
    [t('Software engineering','مهندسی نرم‌افزار'),t('ERP, responsive web interfaces, database-driven workflows and API integration.','ERP، رابط‌های واکنش‌گرا، گردش‌کار دیتابیس و یکپارچه‌سازی API.'),[
      ['projects/zuha-erp/index.html',t('Zuha Perfume ERP','سیستم ERP عطر زُها')],
      ['projects/afg-lottery/index.html',t('AFG Golden Services','AFG Golden Services')],
      ['projects/dunya-erp/index.html',t('Dunya-e Moaser ERP','ERP دنیای معاصر')]
    ]],
    [t('Branding & visual identity','برندینگ و هویت بصری'),t('Logo concepts, typography, palettes and coordinated brand communication.','طرح لوگو، تایپوگرافی، پالت رنگ و ارتباطات منسجم بصری.'),[
      ['projects/pin-noori-creative-identity/index.html','Noori Creative'],
      ['projects/pin-marifat/index.html',t('Marifat Online Academy','آکادمی آنلاین معرفت')],
      ['projects/pin-travel/index.html',t('Afghanistan Travel Planner','افغانستان تراول پلنر')]
    ]],
    [t('Graphic design & motion','دیزاین گرافیک و موشن'),t('Promotional visuals, educational infographics, design principles and motion graphics.','تصاویر تبلیغاتی، اینفوگرافیک آموزشی، اصول دیزاین و موشن گرافیک.'),[
      ['projects/pin-marifat-campaign/index.html',t('Marifat campaign','کمپین معرفت')],
      ['projects/pin-swiss-typography/index.html',t('Swiss typography tips','نکات تایپوگرافی سوئیسی')],
      ['projects/pin-noori-cinematic-reveal/index.html',t('Motion brand reveal','موشن معرفی برند')]
    ]]
  ]
  return `<section id="achievements" class="achievements">
<small>${t('IMPACT / ACHIEVEMENTS','دستاوردها / اثرگذاری')}</small>
<h2>${t('Work backed by real results.','کار حرفه‌ای با دستاوردهای واقعی.')}</h2>
<p class="impact-intro">${t('Combining software engineering, visual identity, teaching and digital content, with a portfolio built through hands-on work.','ترکیب مهندسی نرم‌افزار، هویت بصری، آموزش و تولید محتوای دیجیتال، با پورتفولیویی حاصل از کار عملی.')}</p>
<div class="impact-stats" aria-label="${t('Digital portfolio statistics','آمار پورتفولیو و شبکه‌های اجتماعی')}">${stats.map(([value,label,detail])=>`<article class="impact-stat"><strong>${value}</strong><h3>${label}</h3><p>${detail}</p></article>`).join('')}</div>
<p class="impact-source">${t('Pinterest figures from my account analytics, not unique visitors or customer counts.','آمار از حساب Pinterest است و نشان‌دهندهٔ افراد یکتا یا تعداد مشتریان نیست.')}\u00a0<a href="${pinterest}" target="_blank" rel="noopener noreferrer">${t('Explore my Pinterest profile','مشاهدهٔ پروفایل Pinterest')} ↗</a></p>
<h3 class="impact-subhead">${t('Professional milestones','دستاوردهای حرفه‌ای')}</h3>
<div class="milestone-grid">${milestones.map(([value,label,description])=>`<article class="milestone"><strong>${value}</strong><h3>${label}</h3><p>${description}</p></article>`).join('')}</div>
<p class="impact-source">${t('Professional milestone figures are reported in my published CV.','ارقام دستاوردهای حرفه‌ای مطابق رزومهٔ منتشرشدهٔ من هستند.')}\u00a0<a href="${cv}">${t('Read my CV','مشاهدهٔ رزومه')} ↗</a></p>
<h3 class="impact-subhead">${t('Selected projects by field','نمونه پروژه‌ها بر اساس تخصص')}</h3>
<div class="proof-grid">${work.map(([title,desc,projects],i)=>`<article class="proof-card"><small>0${i+1}</small><h3>${title}</h3><p>${desc}</p><ul>${projects.map(([href,label])=>`<li><a href="${href}">${label} ↗</a></li>`).join('')}</ul></article>`).join('')}</div>
<div class="impact-cta"><a class="btn" href="#work">${t('Explore the full portfolio','دیدن همهٔ نمونه‌کارها')} ↓</a><a class="btn outline" href="#contact">${t('Discuss your project','گفت‌وگو دربارهٔ پروژهٔ شما')} ↗</a></div>
</section>`
}
function learningSection(t,prefix) {
  const cv=(prefix==='fa/'?'../':'./')+'Mohammad%20Sajad%20Noori%20-%20CV%20(2).pdf'
  const courses=[
    [t('Complete Graphic Design Course','کورس کامل دیزاین گرافیک'),t('Sina Imani','سینا ایمانی'),t('Visual identity, typography, composition and branding.','هویت بصری، تایپوگرافی، ترکیب‌بندی و برندینگ.')],
    [t('Full-Stack Web Development','توسعهٔ فول‌استک وب'),'Udemy & Coursera',t('JavaScript, React, Node.js, Laravel, REST APIs and databases.','JavaScript، React، Node.js، Laravel، REST API و دیتابیس.')],
    [t('AI Tools & Workflow Automation','ابزارهای هوش مصنوعی و اتوماسیون'),'Udemy & Coursera',t('Practical AI integration, prompt design and workflows.','کاربرد عملی AI، پرامپت‌نویسی و گردش‌کار.')],
    [t('Graphic Design & Visual Communication','دیزاین گرافیک و ارتباطات بصری'),'Udemy & Coursera',t('Adobe Creative Suite, brand systems, print and digital production.','Adobe Creative Suite، سیستم هویت برند، چاپ و تولید دیجیتال.')]
  ]
  return `<div class="learning-panel" id="education-and-training">
<div class="learning-intro"><small>${t('EDUCATION / PROFESSIONAL DEVELOPMENT','تحصیلات / توسعهٔ حرفه‌ای')}</small><h3>${t('Learning is part of my work.','یادگیری بخشی از کار من است.')}</h3><p>${t('Academic education and professional courses listed in my published CV.','تحصیلات دانشگاهی و کورس‌های حرفه‌ای درج‌شده در رزومهٔ منتشرشده.')}</p></div>
<div class="education-card"><div class="edu-mark" aria-hidden="true">KU</div><div><small>${t('Bachelor’s degree','مدرک لیسانس')}</small><h3>${t('Computer Science, Kabul University','کمپیوتر ساینس، دانشگاه کابل')}</h3><p>${t('Software engineering, web development and database systems.','مهندسی نرم‌افزار، توسعهٔ وب و سیستم‌های دیتابیس.')}</p></div></div>
<div class="course-grid">${courses.map(([title,provider,desc],i)=>`<article class="course-card"><small>${t('COURSEWORK','آموزش حرفه‌ای')} / 0${i+1}</small><h3>${title}</h3><strong>${provider}</strong><p>${desc}</p></article>`).join('')}</div>
<p class="impact-source">${t('Course details are from my CV; individual issuer verification links are not listed here.','جزئیات دوره‌ها مطابق رزومه است؛ لینک‌های جداگانهٔ تأیید سرتیفیکت‌ها در این بخش درج نشده‌اند.')}\u00a0<a href="${cv}">${t('View published CV','مشاهدهٔ رزومه')} ↗</a></p>
</div>`
}
module.exports = {achievementSection,learningSection,analytics}
