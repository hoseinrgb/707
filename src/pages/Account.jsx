import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Link } from '../lib/router';
import { formatPrice, toFa } from '../lib/format';

export default function Account() {
  const { profile, setProfile, count, subtotal, wishlist } = useStore();
  const [form, setForm] = useState(profile);
  const [saved, setSaved] = useState(false);

  const update = (field) => (event) => {
    setSaved(false);
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const submit = (event) => {
    event.preventDefault();
    setProfile({ name: form.name.trim(), phone: form.phone.trim(), city: form.city.trim() });
    setSaved(true);
  };

  return (
    <section className="page account" aria-labelledby="account-title">
      <header className="page__head">
        <p className="section-label" dir="ltr">SECTION — ACCOUNT / SHOP707</p>
        <h1 className="page__title" id="account-title">حساب کاربری</h1>
        <p className="page__lead">اطلاعات شما فقط روی همین مرورگر ذخیره می‌شود؛ ورود با شماره موبایل به‌زودی اضافه می‌شود.</p>
      </header>

      <div className="account__grid">
        <form className="account__form" onSubmit={submit}>
          <h2 className="account__sub">اطلاعات من</h2>
          <label className="field">
            <span className="micro micro--fa">نام و نام خانوادگی</span>
            <input value={form.name} onChange={update('name')} autoComplete="name" />
          </label>
          <label className="field">
            <span className="micro micro--fa">شماره تماس</span>
            <input value={form.phone} onChange={update('phone')} inputMode="tel" dir="ltr" autoComplete="tel" />
          </label>
          <label className="field">
            <span className="micro micro--fa">شهر</span>
            <input value={form.city} onChange={update('city')} autoComplete="address-level2" />
          </label>
          <div className="account__submit">
            <button type="submit" className="btn">ذخیره اطلاعات</button>
            {saved && <p className="contact__sent" role="status">اطلاعات ذخیره شد.</p>}
          </div>
        </form>

        <aside className="account__summary">
          <h2 className="account__sub">خلاصه</h2>
          <dl>
            <div>
              <dt>سبد خرید</dt>
              <dd>{toFa(count)} قطعه</dd>
            </div>
            <div>
              <dt>جمع سبد</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div>
              <dt>علاقه‌مندی‌ها</dt>
              <dd>{toFa(wishlist.length)} قطعه</dd>
            </div>
          </dl>
          <Link to="/shop" className="btn btn--red">ادامه خرید</Link>
        </aside>
      </div>
    </section>
  );
}
