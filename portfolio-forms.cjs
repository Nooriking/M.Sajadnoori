// GitHub Pages is static. These forms create drafts in the visitor's own apps.
// There is deliberately no automatic send, hidden collection, or fake success message.
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
function contactForm(t,email) {
  const options=[
    t('Branding & graphic design','برندینگ و دیزاین گرافیک'),
    t('Website or mobile app','وب‌سایت یا اپلیکیشن'),
    t('ERP and software','ERP و نرم‌افزار'),
    t('AI and automation','هوش مصنوعی و اتوماسیون'),
    t('Other','سایر موارد')
  ]
  return `<div class="project-inquiry">
<h3>${t('Tell me about your project','دربارهٔ پروژه‌تان بگویید')}</h3>
<p class="form-intro">${t('Share a few details to start a conversation. Open a draft in email or WhatsApp.','چند معلومات کوتاه دربارهٔ پروژه بنویسید و از طریق ایمیل یا واتس‌اپ با من در تماس شوید.')}</p>
<form class="site-form" id="project-form" data-form="project" data-subject="${t('Portfolio project inquiry','درخواست پروژه از پورتفولیو')}" data-recipient="${esc(email)}" action="mailto:${esc(email)}" method="post" enctype="text/plain">
<div class="form-pair">
<label>${t('Your name','نام شما')}<input name="name" autocomplete="name" required maxlength="100"></label>
<label>${t('Email (optional)','ایمیل (اختیاری)')}<input name="email" type="email" autocomplete="email" maxlength="150"></label>
</div>
<label>${t('What do you need?','به کدام خدمت نیاز دارید؟')}<select name="service" required><option value="">${t('Choose a service','انتخاب خدمت')}</option>${options.map(v=>`<option>${esc(v)}</option>`).join('')}</select></label>
<label>${t('Project details','جزئیات پروژه')}<textarea name="message" rows="5" required maxlength="1200" placeholder="${t('Tell me the goal, scope and timeframe for your project.','هدف، نیازمندی‌ها و زمان موردنظر پروژه را بنویسید.')}"></textarea></label>
<div class="form-actions"><button class="btn" type="submit" name="channel" value="email">${t('Open email draft','باز کردن پیش‌نویس ایمیل')} ↗</button><button class="btn outline whatsapp-draft" type="submit" name="channel" value="whatsapp" hidden>${t('Open WhatsApp draft','باز کردن پیش‌نویس واتس‌اپ')} ↗</button></div>
<p class="form-note">${t('Your details are not stored by this website. Your email or WhatsApp app opens with a draft for you to review and send.','این وب‌سایت معلومات شما را ذخیره نمی‌کند. متن برای بررسی و ارسال توسط شما در برنامهٔ ایمیل یا واتس‌اپ باز می‌شود.')}</p>
</form></div>`
}
function feedbackForm(t,email) {
  return `<div class="feedback-box" id="feedback"><div>
<h3>${t('Worked with me?','قبلاً با من همکاری کرده‌اید؟')}</h3>
<p>${t('I welcome honest feedback on the project, communication and final result. Feedback stays private unless you explicitly agree to publication and I review it.','دیدگاه صادقانهٔ شما دربارهٔ پروژه، ارتباطات و نتیجهٔ نهایی برایم ارزشمند است. نظر شما خصوصی می‌ماند، مگر با رضایت صریح شما و پس از بررسی.')}</p></div>
<form class="site-form" id="feedback-form" data-form="feedback" data-subject="${t('Portfolio client feedback','بازخورد مشتری پورتفولیو')}" data-recipient="${esc(email)}" action="mailto:${esc(email)}" method="post" enctype="text/plain">
<div class="form-pair"><label>${t('Your name','نام شما')}<input name="name" autocomplete="name" required maxlength="100"></label><label>${t('Project / company (optional)','پروژه یا شرکت (اختیاری)')}<input name="project" maxlength="100"></label></div>
<label>${t('Your feedback','نظر شما')}<textarea name="message" required rows="4" maxlength="1200"></textarea></label>
<label class="consent"><input type="checkbox" name="publish" value="yes"> ${t('You may publish my feedback with my name after review.','پس از بررسی، اجازه دارید نظر مرا همراه نامم منتشر کنید.')}</label>
<button type="submit" class="btn" name="channel" value="email">${t('Open feedback email','باز کردن ایمیل بازخورد')} ↗</button>
<p class="form-note">${t('Opens an email draft. Nothing is posted automatically.','پیش‌نویس ایمیل باز می‌شود. هیچ نظری خودکار منتشر نمی‌شود.')}</p></form></div>`
}
module.exports = {contactForm,feedbackForm}
