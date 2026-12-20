import { useState } from 'react';
import ProductArt from './ProductArt.jsx';

export default function ProductImage({ product, name = '', compact = false, className = '' }) {
  const [failed, setFailed] = useState(false);
  const src = product?.image || (product?.slug ? `/img/products/${product.slug}.jpg` : '');
  if (!src || failed) {
    return <ProductArt hue={product?.hue} category={product?.category} icon={product?.icon} label={name} compact={compact} />;
  }
  return (
    <img
      className={`photo${compact ? ' photo-sm' : ''}${className ? ' ' + className : ''}`}
      src={src}
      alt={name}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
