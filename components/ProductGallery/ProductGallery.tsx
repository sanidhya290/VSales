'use client';

import './ProductGallery.css';
import { useRef, useState } from 'react';
import type { ProductView } from '../../lib/product-media';

function imagePath(view: ProductView) {
  return '/images/' + view.file + '.jpg';
}

export default function ProductGallery({ views, name }: { views: ProductView[]; name: string }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const view = views[index];

  return (
    <section className="product-gallery" aria-label={name + ' images'}>
      <figure className="gallery-frame">
        <button className="gallery-image" type="button" ref={opener} onClick={() => dialog.current?.showModal()}
          aria-label={'View larger image: ' + view.label}>
          <img src={imagePath(view)} alt={view.alt} width="525" height="525" fetchPriority={index === 0 ? 'high' : 'auto'} />
          <span aria-hidden="true">View larger ↗</span>
        </button>
        <figcaption aria-live="polite">
          <strong>{view.label}</strong>
          <p>{view.caption}</p>
        </figcaption>
      </figure>
      {views.length > 1 && (
        <div className="gallery-thumbs" role="group" aria-label="Product views">
          {views.map((photo, position) => (
            <button key={photo.file} type="button" aria-pressed={position === index} onClick={() => setIndex(position)}>
              <img src={imagePath(photo)} alt="" width="64" height="64" />
              <span>{photo.label}</span>
            </button>
          ))}
        </div>
      )}
      <p className="gallery-note">{views.some(photo => !photo.family)
        ? 'Illustrative images. Check dimensions and markings before ordering.'
        : 'Check dimensions and markings before ordering.'}</p>
      <dialog className="gallery-dialog" ref={dialog} onClose={() => opener.current?.focus()} aria-label={view.label}>
        <div className="gallery-dialog-header">
          <strong>{view.label}</strong>
          <button className="button button-outline" type="button" onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <img src={imagePath(view)} alt={view.alt} width="525" height="525" loading="lazy" />
      </dialog>
    </section>
  );
}
