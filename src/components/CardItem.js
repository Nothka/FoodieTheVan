import React, { useState } from 'react';
import Modal from './Modal';

function CardItem({ src, text, label, variant }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <li className="cards__item">
      {variant === 'menu' ? (
        <button type="button" className="street-menu__card" aria-haspopup="dialog"
          onClick={() => setIsModalOpen(true)}>
          <img className="street-menu__card-photo" alt="" src={src} loading="lazy" decoding="async" />
          <span className="street-menu__card-info">
            <span className="street-menu__card-category" aria-hidden="true">{label}</span>
            <span className="street-menu__card-name">{text}</span>
          </span>
          <span className="street-menu__card-arrow" aria-hidden="true">↗</span>
        </button>
      ) : (
        <button type="button" className="cards__item__link cards__item__trigger"
          aria-haspopup="dialog" onClick={() => setIsModalOpen(true)}>
          <span className="cards__item__pic-wrap" data-category={label}>
            <img className="cards__item__img" alt="" src={src} loading="lazy" />
          </span>
          <span className="cards__item__info">
            <span className="cards__item__text">{text}</span>
          </span>
        </button>
      )}
      {isModalOpen && (
        <Modal open onClose={() => setIsModalOpen(false)} image={src} title={text} variant={variant} />
      )}
    </li>
  );
}

export default CardItem;
