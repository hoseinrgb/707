import { useState } from 'react';

const CHANNELS = [
  { label: 'ایمیل', value: 'hello@shop707.example', ltr: true },
  { label: 'اینستاگرام', value: '@shop707', ltr: true },
  { label: 'ساعات پاسخ‌گویی', value: 'شنبه تا پنجشنبه — ۱۰ تا ۱۸', ltr: false },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const update = (field) => (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }));

  const submit = (event) => {
    event.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section className="page contact" aria-labelledby="contact-title">
      <header className="page__head">
        <p className="section-label" dir="ltr">SECTION — CONTACT / SHOP707</p>
        <h1 className="page__title" id="contact-title">تماس</h1>
        <p className="page__lead">برای همکاری، سفارش عمده یا پرسش درباره دراپ ۰۱ با ما در ارتباط باشید.</p>
      </header>

      <div className="contact__grid">
        <ul className="contact__channels">
          {CHANNELS.map((channel) => (
            <li key={channel.label}>
              <span className="micro micro--fa contact__label">{channel.label}</span>
              <span className="contact__value" dir={channel.ltr ? 'ltr' : 'rtl'}>{channel.value}</span>
            </li>
          ))}
        </ul>

        <form className="contact__form" onSubmit={submit}>
          <label className="field">
            <span className="micro micro--fa">نام</span>
            <input required value={form.name} onChange={update('name')} autoComplete="name" />
          </label>
          <label className="field">
            <span className="micro micro--fa">ایمیل</span>
            <input required type="email" dir="ltr" value={form.email} onChange={update('email')} autoComplete="email" />
          </label>
          <label className="field field--full">
            <span className="micro micro--fa">پیام</span>
            <textarea required rows="5" value={form.message} onChange={update('message')} />
          </label>
          <div className="contact__submit">
            <button type="submit" className="btn btn--red">ارسال پیام</button>
            {sent && (
              <p className="contact__sent" role="status">
                پیام شما ثبت شد. به‌زودی پاسخ می‌دهیم.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
