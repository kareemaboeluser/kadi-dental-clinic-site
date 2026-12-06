import React from 'react';
import logo from './assets/logo.png';
import implant from './assets/implant.jpg';
import stone from './assets/stone.jpg';

const WA = 'https://wa.me/201023749765?text=' + encodeURIComponent('أريد حجز ميعاد في عيادات كادي');
const TEL1 = 'tel:+201023749765';
const TEL2 = 'tel:+201097513098';
const MAPS =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('خدمات البنفسج ٤، التجمع الأول، القاهرة الجديدة');

const services = [
  { n: '٠١', t: 'زراعة الأسنان', d: 'تعويض سن مفقود بزرعة مثبتة في العظم، بدل الجسر أو الطقم.' },
  { n: '٠٢', t: 'تقويم الأسنان', d: 'ترتيب الأسنان المزدحمة أو المتباعدة على فترة علاج.' },
  { n: '٠٣', t: 'تجميل الأسنان', d: 'تغيير شكل ولون الأسنان بواجهات خزفية أو حشو تجميلي.' },
  { n: '٠٤', t: 'معالجات الأسنان', d: 'حشو، علاج عصب، وخلع — حسب الحالة والفحص.' },
];

const week = [
  ['السبت', true], ['الأحد', true], ['الاتنين', true], ['الثلاثاء', true],
  ['الأربع', true], ['الخميس', true], ['الجمعة', false],
] as [string, boolean][];

const DEMO_CHIP = false;

function useReveal() {
  React.useEffect(() => {
    document.documentElement.classList.add('k-anim');
    const els = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    const secs = Array.from(document.querySelectorAll('.k-sec'));
    if (!('IntersectionObserver' in window)) { secs.forEach((s) => s.classList.add('is-hair')); return () => io.disconnect(); }
    const io2 = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('is-hair');
          io2.unobserve(e.target);
        });
      },
      { rootMargin: '0px 0px -16% 0px' }
    );
    secs.forEach((s) => io2.observe(s));
    return () => { io.disconnect(); io2.disconnect(); };
  }, []);
}

export function App() {
  useReveal();

  return (
    <div className="k" dir="rtl" lang="ar">
      <svg className="k-grain" aria-hidden="true">
        <filter id="kNoise">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#kNoise)" opacity="0.09" />
      </svg>

      <a className="k-skip" href="#services">تخطَّ إلى الخدمات</a>

      <header className="k-top">
        <img className="k-top-logo" src={logo} alt="شعار عيادات كادي" height={34} />
        <span className="k-top-t">عيادات كادي · لطب الأسنان · التجمع الأول</span>
        <a className="k-top-c" href={WA}>واتساب</a>
      </header>

      <main>
        <section className="k-open">
          <p className="k-eyebrow" data-reveal>القاهرة الجديدة · التجمع الأول</p>
          <h1 className="k-name" data-reveal>
            <span className="k-ln"><span>عيادات</span></span>
            <span className="k-ln"><span>كادي</span></span>
          </h1>
          <p className="k-since" data-reveal><i>من سنة</i> ٢٠٠١</p>
          <p className="k-lead" data-reveal>
            عيادة أسنان في التجمع الأول، خدمات البنفسج ٤. بتستقبل من السبت للخميس، من ١٢ الضهر لـ ٩
            بالليل.
          </p>
          <div className="k-actions" data-reveal>
            <a className="k-btn" href={WA}>احجز على واتساب</a>
            <a className="k-tel" href={TEL1} dir="ltr">0102 374 9765</a>
          </div>
        </section>

        <section className="k-sec" id="services">
          <p className="k-num" data-reveal>٠١</p>
          <h2 className="k-h2" data-reveal>
            <span className="k-ln"><span>أربع خدمات،</span></span>
            <span className="k-ln"><span>كل واحدة باسمها</span></span>
          </h2>
          <p className="k-note" data-reveal>
            القائمة زي ما هي منشورة على موقع العيادة، من غير إضافات.
          </p>

          <div className="k-reg">
            {services.map((s) => (
              <article className="k-reg-i" key={s.n} data-reveal>
                <span className="k-reg-n">{s.n}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </article>
            ))}
          </div>
          <figure className="k-fig">
            <img src={implant} alt="رسم توضيحي لمكونات زراعة الأسنان: الزرعة والدعامة والتاج" width={674} height={455} loading="lazy" decoding="async" />
            <figcaption>رسم زراعة الأسنان من صفحة العيادة، كما هو.</figcaption>
          </figure>
        </section>

        <section className="k-sec" id="hours">
          <p className="k-num" data-reveal>٠٢</p>
          <h2 className="k-h2" data-reveal>
            <span className="k-ln"><span>من السبت للخميس</span></span>
            <span className="k-ln"><span>١٢ الظهر — ٩ بالليل</span></span>
          </h2>
          <p className="k-note" data-reveal>الجمعة مقفول. المواعيد دي زي ما هي منشورة على موقع العيادة.</p>
          <ul className="k-week" data-reveal>
            {week.map(([d, open]) => (
              <li key={d} className={open ? '' : 'off'}>
                <b>{d}</b>
                <span>{open ? '١٢ — ٩' : 'مقفول'}</span>
              </li>
            ))}
          </ul>
        </section>

        <figure className="k-band" aria-hidden="true">
          <img src={stone} alt="" width={1600} height={1600} loading="lazy" decoding="async" />
          <figcaption>خلفية حجرية، من ويكيميديا كومنز (CC0)</figcaption>
        </figure>

        <section className="k-sec" id="visit">
          <p className="k-num" data-reveal>٠٣</p>
          <h2 className="k-h2" data-reveal>
            <span className="k-ln"><span>خدمات البنفسج ٤،</span></span>
            <span className="k-ln"><span>التجمع الأول</span></span>
          </h2>
          <p className="k-note" data-reveal>القاهرة الجديدة — د/ أحمد عكاشة</p>
          <div className="k-contact" data-reveal>
            <a href={WA}>واتساب</a>
            <a href={TEL1} dir="ltr">0102 374 9765</a>
            <a href={TEL2} dir="ltr">0109 751 3098</a>
            <a href={MAPS} target="_blank" rel="noreferrer">افتح على الخريطة</a>
          </div>
        </section>

        <section className="k-sec k-quote-sec">
          <blockquote className="k-quote" data-reveal>
            «ندير صحة مرضانا من سنة ٢٠٠١.»
            <cite>
              الجملة دي من كلام العيادة عن نفسها على موقعها. مفيش عندنا رقم أو مستند تاني يثبتها،
              فمنسِبناها لصاحبها.
            </cite>
          </blockquote>
        </section>
      </main>

      <footer className="k-foot">
        {DEMO_CHIP && <span className="k-chip">عرض تصميم</span>}
        <p>
          نموذج تصميم غير رسمي — مش الصفحة الرسمية للعيادة. البيانات من موقع العيادة. الأسعار مش منشورة،
          فمفيش رقم مكتوب هنا. الصور مش مستخدمة، لأن العيادة مفيش عندها صور للمكان منشورة.
        </p>
      </footer>
    </div>
  );
}
