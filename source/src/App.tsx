import React, { useEffect, useRef } from 'react';
import { FileCard } from '@instinct/files';
import logoImg from './photos/logo.png';
import roomImg from './photos/room.jpg';

const WA = '201023749765';
const TEL = '+201023749765';
const TEL_DISPLAY = '0102 374 9765';
const TEL2_DISPLAY = '0109 751 3098';
const MAPS =
    'https://maps.google.com/?q=' +
    encodeURIComponent('عيادات كادي لطب الأسنان، خدمات البنفسج ٤، التجمع الأول، القاهرة الجديدة');

const wa = (message: string) => `https://wa.me/${WA}?text=${encodeURIComponent(message)}`;
const BOOK = 'السلام عليكم، أرجو حجز ميعاد في عيادات كادي لطب الأسنان.';

const SERVICES = [
    {
        n: '٠١',
        title: 'زراعة الأسنان',
        note: 'تعويض سن مفقود بزرعة مثبتة في العظم، بدل الجسر أو الطقم.',
    },
    {
        n: '٠٢',
        title: 'تقويم الأسنان',
        note: 'ترتيب الأسنان المزدحمة أو المتباعدة على فترة علاج.',
    },
    {
        n: '٠٣',
        title: 'تجميل الأسنان',
        note: 'تغيير شكل ولون الأسنان بواجهات خزفية أو حشو تجميلي.',
    },
    {
        n: '٠٤',
        title: 'معالجات الأسنان',
        note: 'حشو، علاج عصب، وخلع — حسب الحالة والفحص.',
    },
];

const DAYS = [
    { d: 'السبت', open: true },
    { d: 'الأحد', open: true },
    { d: 'الاتنين', open: true },
    { d: 'الثلاثاء', open: true },
    { d: 'الأربع', open: true },
    { d: 'الخميس', open: true },
    { d: 'الجمعة', open: false },
];

function WaIcon() {
    return (
        <svg className="kd-wa" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
                fill="currentColor"
                d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm0 18.02h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.19-.31a8.16 8.16 0 0 1-1.25-4.35c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.2-8.27 8.2Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.79.96-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.39.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.48c-.16 0-.43.06-.65.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.22-.17-.47-.29Z"
            />
        </svg>
    );
}

export default function App() {
    const pageRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const root = pageRef.current;
        if (!root) return;
        root.classList.add('js');
        const items = Array.from(root.querySelectorAll('[data-reveal]'));
        if (!('IntersectionObserver' in window)) {
            items.forEach((el) => el.classList.add('is-in'));
            return;
        }
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-in');
                        io.unobserve(entry.target);
                    }
                });
            },
            { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
        );
        items.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);

    return (
        <FileCard>
            <div className="kd-page" ref={pageRef} dir="rtl" lang="ar">
                <header className="kd-top">
                    <a className="kd-brand" href="#top">
                        <img className="kd-brand__logo" src={logoImg} alt="شعار عيادات كادي لطب الأسنان" />
                        <span className="kd-brand__text">
                            <span className="kd-brand__name">عيادات كادي</span>
                            <span className="kd-brand__sub">لطب الأسنان · التجمع الأول</span>
                        </span>
                    </a>
                    <nav className="kd-nav" aria-label="أقسام الصفحة">
                        <a href="#services">الخدمات</a>
                        <a href="#hours">المواعيد</a>
                        <a href="#place">العنوان</a>
                    </nav>
                    <a className="kd-topcta" href={wa(BOOK)} target="_blank" rel="noopener noreferrer">
                        <WaIcon />
                        واتساب
                    </a>
                </header>

                <section className="kd-hero" id="top">
                    <div className="kd-hero__copy">
                        <p className="kd-eyebrow">
                            <span className="kd-eyebrow__line" aria-hidden="true" />
                            القاهرة الجديدة · التجمع الأول
                        </p>
                        <h1>
                            عيادات كادي
                            <span>من سنة ٢٠٠١.</span>
                        </h1>
                        <p className="kd-lede">
                            عيادة أسنان في التجمع الأول، خدمات البنفسج ٤. بتستقبل من السبت للخميس، من ١٢
                            الضهر لـ ٩ بالليل.
                        </p>
                        <div className="kd-hero__actions">
                            <a className="kd-btn kd-btn--solid" href={wa(BOOK)} target="_blank" rel="noopener noreferrer">
                                <WaIcon />
                                احجز على واتساب
                            </a>
                            <a className="kd-btn kd-btn--ghost" href={`tel:${TEL}`}>
                                <span dir="ltr">{TEL_DISPLAY}</span>
                            </a>
                        </div>
                        <p className="kd-hero__fine">
                            الصفحة دي عرض تصميم، والحجز بيتفتح في واتساب. مفيش بيانات بتتخزن هنا.
                        </p>
                    </div>
                    <div className="kd-hero__mark">
                        <img src={logoImg} alt="" aria-hidden="true" />
                        <p className="kd-hero__marknote">شعار العيادة من موقعها.</p>
                    </div>
                </section>

                <section className="kd-since">
                    <p className="kd-since__big" data-reveal>
                        «ندير صحة مرضانا من سنة ٢٠٠١.»
                    </p>
                    <p className="kd-since__note" data-reveal>
                        الجملة دي من كلام العيادة عن نفسها على موقعها. مفيش عندنا رقم أو مستند تاني يثبتها،
                        فمنسِبناها لصاحبها.
                    </p>
                </section>

                <section className="kd-sec" id="services">
                    <div className="kd-sec__head" data-reveal>
                        <span className="kd-kicker">الخدمات</span>
                        <h2>أربع خدمات، كل واحدة باسمها.</h2>
                        <p>القائمة زي ما هي منشورة على موقع العيادة، من غير إضافات.</p>
                    </div>
                    <div className="kd-rows">
                        {SERVICES.map((s) => (
                            <article className="kd-row" key={s.n} data-reveal>
                                <span className="kd-row__n">{s.n}</span>
                                <div className="kd-row__body">
                                    <h3>{s.title}</h3>
                                    <p>{s.note}</p>
                                </div>
                                <a
                                    className="kd-row__cta"
                                    href={wa(`السلام عليكم، عندي سؤال عن: ${s.title}.`)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    اسأل
                                </a>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="kd-photo" aria-label="صورة توضيحية">
                    <figure className="kd-photo__fig">
                        <img src={roomImg} alt="صورة توضيحية مولّدة لاستقبال عيادة أسنان" loading="lazy" />
                    </figure>
                    <p className="kd-photo__note">
                        صورة توضيحية مولّدة لشكل استقبال عيادة — مش صورة من عيادات كادي. العيادة مفيش عندها
                        صور للمكان منشورة على موقعها.
                    </p>
                </section>

                <section className="kd-hours" id="hours">
                    <div className="kd-hours__copy" data-reveal>
                        <span className="kd-kicker">المواعيد</span>
                        <h2>من السبت للخميس</h2>
                        <p className="kd-hours__big">١٢:٠٠ ظهرًا — ٩:٠٠ مساءً</p>
                        <p className="kd-hours__note">
                            الجمعة مقفول. المواعيد دي زي ما هي منشورة على موقع العيادة.
                        </p>
                    </div>
                    <div className="kd-hours__grid" data-reveal>
                        {DAYS.map((day) => (
                            <div className={`kd-day${day.open ? '' : ' kd-day--off'}`} key={day.d}>
                                <span className="kd-day__name">{day.d}</span>
                                <span className="kd-day__state">{day.open ? '١٢ — ٩' : 'مقفول'}</span>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="kd-place" id="place">
                    <div className="kd-place__copy">
                        <span className="kd-kicker kd-kicker--light">العنوان</span>
                        <address>
                            خدمات البنفسج ٤، التجمع الأول
                            <br />
                            القاهرة الجديدة — د/ أحمد عكاشة
                        </address>
                        <p className="kd-place__phones">
                            <a href={`tel:${TEL}`} dir="ltr">{TEL_DISPLAY}</a>
                            <a href="tel:+201097513098" dir="ltr">{TEL2_DISPLAY}</a>
                        </p>
                        <div className="kd-place__actions">
                            <a className="kd-btn kd-btn--solid" href={wa(BOOK)} target="_blank" rel="noopener noreferrer">
                                <WaIcon />
                                واتساب
                            </a>
                            <a className="kd-btn kd-btn--ghost kd-btn--onDark" href={MAPS} target="_blank" rel="noopener noreferrer">
                                افتح على الخريطة
                            </a>
                        </div>
                    </div>
                    <div className="kd-place__aside">
                        <p className="kd-place__kicker">قبل الحجز</p>
                        <ul>
                            <li>الأرقام اللي فوق منشورة على الموقع، والواتساب على الأول منهم.</li>
                            <li>الأسعار مش منشورة — اسأل على واتساب.</li>
                            <li>الإيميلين اللي على الموقع مش واضح أنهي واحد بيتابَع، فمش بنرشح واحد منهم.</li>
                        </ul>
                    </div>
                </section>

                <footer className="kd-foot">
                    <p>نموذج تصميم غير رسمي — مش الصفحة الرسمية للعيادة. البيانات والشعار من موقع العيادة، والصور توضيحية مولّدة.</p>
                </footer>
            </div>
        </FileCard>
    );
}
