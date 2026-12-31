'use strict';

// Build a portable draft URL without collecting or submitting information on this site.
// The fixed destinations are the portfolio owner's already-listed contact details.
function makePortfolioDraft({kind, channel, recipient, subject, fields, lang}) {
  const fa = lang === 'fa';
  const t = (en,dr) => fa ? dr : en;
  const clean = x => String(x || '').trim();
  const rows = [[t('Name','نام'),clean(fields.name)]];
  if (kind === 'feedback') {
    if (clean(fields.project)) rows.push([t('Project','پروژه'),clean(fields.project)]);
    rows.push([t('Feedback','نظر'),clean(fields.message)]);
    rows.push([t('Consent to publish after review','رضایت برای نشر پس از بررسی'),fields.publish==='yes'?t('Yes','بلی'):t('No','نخیر')]);
  } else {
    if (clean(fields.email)) rows.push([t('Email','ایمیل'),clean(fields.email)]);
    rows.push([t('Requested service','خدمت درخواستی'),clean(fields.service)]);
    rows.push([t('Details','جزئیات'),clean(fields.message)]);
  }
  const body = rows.map(([key,value]) => key + ': ' + value).join('\n\n');
  if (channel === 'whatsapp' && kind === 'project') {
    return 'https://wa.me/93744442863?text=' + encodeURIComponent(subject + '\n\n' + body);
  }
  return 'mailto:' + recipient + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
}
if (typeof module !== 'undefined' && module.exports) module.exports = {makePortfolioDraft};

if (typeof document !== 'undefined') {
  for (const form of document.querySelectorAll('.site-form')) {
    const whatsapp = form.querySelector('.whatsapp-draft');
    if (whatsapp) whatsapp.hidden = false;
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const fields = Object.fromEntries(new FormData(form).entries());
      const href = makePortfolioDraft({
        kind: form.dataset.form,
        channel: event.submitter?.value || 'email',
        recipient: form.dataset.recipient,
        subject: form.dataset.subject,
        fields,
        lang: document.documentElement.lang
      });
      if (href.startsWith('https://')) window.open(href, '_blank', 'noopener,noreferrer');
      else window.location.href = href;
    });
  }
}
