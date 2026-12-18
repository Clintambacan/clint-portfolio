import React from 'react';
import { getIcon } from '../data/icons';
import './Icon3D.css';

/**
 * Renders a glossy 3D icon from public/icons/ using <picture> (WebP + PNG fallback),
 * explicit width/height attributes to prevent CLS, and optional subtle float animation.
 */
export default function Icon3D({
  name,
  size = 32,
  sizeVariant = 'sm',
  alt = '',
  loading = 'lazy',
  float = false,
  className = '',
}) {
  const icon = getIcon(name);
  if (!icon) return null;

  const isLarge = sizeVariant === 'lg' || size > 128;
  const webpSrc = isLarge ? icon.webp512 : icon.webp128;
  const pngSrc = isLarge ? icon.png512 : icon.png128;
  const isDecorative = alt === '';

  return (
    <picture
      className={`icon-3d ${float ? 'icon-3d--float' : ''} ${className}`.trim()}
      aria-hidden={isDecorative ? 'true' : undefined}
    >
      <source srcSet={webpSrc} type="image/webp" />
      <img
        src={pngSrc}
        alt={alt}
        width={size}
        height={size}
        loading={loading}
        decoding="async"
        className="icon-3d__img"
        style={{ width: size, height: size }}
      />
    </picture>
  );
}
