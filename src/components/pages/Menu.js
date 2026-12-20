import React, { useState } from 'react';
import CardItem from '../CardItem';
import Footer from '../Footer';
import { ORDER_URL } from '../../restaurant';
import './Menu.css';

const items = [
  ['cheeseburger', 'Cheeseburger', 'Burger'],
  ['chicken-salad', 'Chicken Salad', 'Salad'],
  ['burger-3', 'Crispy Burger', 'Burger'],
  ['burger-4', 'Foodie Burger', 'Burger'],
  ['crispy-chicken-tortilla', 'Crispy Chicken Tortilla', 'Tortilla'],
  ['special-grilled-cheese', 'Special Grilled Cheese', 'Burger'],
  ['loaded-fries', 'Loaded Fries', 'Fries & Chicken'],
  ['halloumi-salad', 'Halloumi Salad', 'Salad'],
  ['egg-toast-sandwich', 'Egg Toast Sandwich', 'Sandwich'],
  ['pulled-pork-tortilla', 'Pulled Pork Tortilla', 'Tortilla'],
  ['chicken-breast-tortilla', 'Grilled Chicken Tortilla', 'Tortilla'],
  ['pulled-pork-sandwich', 'Pulled Pork Sandwich', 'Sandwich'],
  ['crispy-menu', 'Crispy Menu', 'Fries & Chicken'],
  ['blue-cheese-burger', 'Blue Cheese Burger', 'Burger'],
  ['nutella-banana-pancake', 'Nutella Banana Biscuit Pancake', 'Pancakes'],
];

const categories = [
  ['All', 'All dishes'],
  ['Burger', 'Burgers'],
  ['Sandwich', 'Sandwiches'],
  ['Tortilla', 'Tortillas'],
  ['Salad', 'Salads'],
  ['Fries & Chicken', 'Fries & chicken'],
  ['Pancakes', 'Pancakes'],
];

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const visibleItems = selectedCategory === 'All' ? items : items.filter(([, , category]) => category === selectedCategory);
  const categoryLabel = categories.find(([key]) => key === selectedCategory)[1];

  return (
    <>
      <main className="street-menu">
        <header className="street-menu__hero">
          <div className="street-menu__hero-copy">
            <p className="street-menu__kicker">Foodie The Van <span aria-hidden="true">/</span> Arad</p>
            <h1>Sample <em>menu.</em></h1>
            <p className="street-menu__intro">Burgers, loaded fries and something sweet. A look at the food truck menu concept.</p>
            <a className="street-menu__order" href={ORDER_URL}>
              Current menu on Wolt <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="street-menu__hero-photo">
            <img src="/images/burger-4.jpeg" alt="" fetchpriority="high" />
            <span className="street-menu__photo-caption">Foodie Burger</span>
          </div>
        </header>

        <section className="street-menu__browse" aria-labelledby="browse-menu">
          <div className="street-menu__section-head">
            <h2 id="browse-menu">Browse the menu</h2>
            <p aria-live="polite" aria-atomic="true">
              {visibleItems.length} {visibleItems.length === 1 ? 'dish' : 'dishes'}
              {selectedCategory !== 'All' && ` · ${categoryLabel}`}
            </p>
          </div>
          <div className="street-menu__filters" role="group" aria-label="Filter dishes by category">
            {categories.map(([key, label]) => (
              <button type="button" key={key} aria-pressed={selectedCategory === key}
                onClick={() => setSelectedCategory(key)}>
                {label}
              </button>
            ))}
          </div>
          <ul className="street-menu__grid">
            {visibleItems.map(([image, name, category]) => (
              <CardItem key={image} src={`/images/${image}.jpeg`} text={name} label={category} variant="menu" />
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
