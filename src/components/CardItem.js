import React, { useState } from 'react';
import Modal from './Modal';

function CardItem({ src, text, label }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <li className="cards__item">
      <button type="button" className="cards__item__link cards__item__trigger"
        aria-haspopup="dialog" onClick={() => setIsModalOpen(true)}>
        <span className="cards__item__pic-wrap" data-category={label}>
          <img className="cards__item__img" alt="" src={src} loading="lazy" />
        </span>
        <span className="cards__item__info">
          <span className="cards__item__text">{text}</span>
        </span>
      </button>
      {isModalOpen && (
        <Modal open onClose={() => setIsModalOpen(false)} image={src} title={text} />
      )}
    </li>
  );
}

export default CardItem;
