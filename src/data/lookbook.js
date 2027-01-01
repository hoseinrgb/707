import { images } from './images';

// Six panels of the curved lookbook strip.
// The first three sit on the front of the ring, the last three on the back.
export const lookbook = [
  { id: 'lb-01', image: images.look[0], productId: 'puffer-white-06', title: 'پافر سفید ۰۶', tag: 'FRONT / 01' },
  { id: 'lb-02', image: images.look[1], productId: 'bomber-02', title: 'بامبر اورسایز ۰۲', tag: 'FRONT / 02' },
  { id: 'lb-03', image: images.teeMen, productId: 'tee-07', title: 'تیشرت اورسایز ۰۷', tag: 'FRONT / 03' },
  { id: 'lb-04', image: images.trousers, productId: 'trousers-08', title: 'شلوار کارگو ۰۸', tag: 'BACK / 04' },
  { id: 'lb-05', image: images.look[4], productId: 'puffer-armor-01', title: 'پافر زره ۰۱', tag: 'BACK / 05' },
  { id: 'lb-06', image: images.teeWomen, productId: 'tee-women-09', title: 'تیشرت اورسایز زنانه ۰۹', tag: 'BACK / 06' },
];

export const stripThumbs = [
  { src: images.thumbs[0], alt: 'پرتره کلوزآپ با کلاه بافت و عینک' },
  { src: images.thumbs[1], alt: 'پافر هوددار در کوچه شهری' },
  { src: images.thumbs[2], alt: 'فیگور خمیده در استودیو' },
  { src: images.thumbs[3], alt: 'کلوزآپ شانه پافر' },
  { src: images.thumbs[4], alt: 'حرکت دست باز در استودیو' },
  { src: images.thumbs[5], alt: 'ایست کامل در خیابان' },
];
