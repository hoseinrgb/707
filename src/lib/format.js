const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toFa(value) {
  return String(value).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

export function formatPrice(toman) {
  const grouped = Math.round(toman).toLocaleString('en-US');
  return `${toFa(grouped.replace(/,/g, '٬'))} تومان`;
}
