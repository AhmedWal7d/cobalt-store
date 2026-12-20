import credits from '../lib/credits.js';
import { useLang } from '../i18n.jsx';

export default function Credits() {
  const { lang } = useLang();
  const ar = lang === 'ar';
  return (
    <div className="page">
      <div className="section-head">
        <div>
          <span className="eyebrow">{ar ? 'الصور' : 'Photos'}</span>
          <h1>{ar ? 'حقوق الصور' : 'Image credits'}</h1>
          <p className="muted">
            {ar
              ? 'كل صور المنتجات في المتجر من ويكيميديا كومنز، مقصوصة ومصغّرة إلى ٨٠٠×٨٠٠ بكسل. تحت كل صورة اسم المصوّر ورابط المصدر والرخصة.'
              : 'Every product photo comes from Wikimedia Commons, cropped and resized to 800x800 px. Each one lists its creator, source page and licence.'}
          </p>
        </div>
      </div>

      <div className="credits-list">
        {credits.map((c) => (
          <div className="credit-row" key={c.slug}>
            <div className="credit-thumb">
              <img src={`/img/products/${c.file}?v=5`} alt={ar ? c.nameAr : c.nameEn} loading="lazy" />
            </div>
            <div className="credit-body">
              <strong>{ar ? c.nameAr : c.nameEn}</strong>
              <span className="muted small">{c.creator}</span>
              <div className="credit-links">
                <a href={c.source} target="_blank" rel="noreferrer noopener">
                  {ar ? 'المصدر على ويكيميديا' : 'Source on Wikimedia'}
                </a>
                {c.licenseUrl ? (
                  <a href={c.licenseUrl} target="_blank" rel="noreferrer noopener">{c.license}</a>
                ) : (
                  <span className="credit-license">{c.license}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="muted small" style={{ marginTop: 18 }}>
        {ar
          ? 'المنتجات اللي ظاهرة برسمة بدل صورة ملهاش صورة برخصة مناسبة، فاستخدمنا الرسمة الأصلية بتاعتنا.'
          : 'Products shown with the drawn icon instead of a photo had no suitable free-licence image, so the store uses its own illustration for them.'}
      </p>
    </div>
  );
}
