import React, { useRef, useState } from 'react';
import TuneIcon from '@mui/icons-material/Tune';
import CardItem from '../CardItem';
import Footer from '../Footer';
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
const categories = ['All', 'Burger', 'Sandwich', 'Tortilla', 'Salad', 'Fries & Chicken', 'Pancakes'];

export default function Menu() {
  const filterButton = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const visibleItems = selectedCategory === 'All' ? items : items.filter(([, , category]) => category === selectedCategory);

  return (
    <>
      <main>
        <h1 className="title">Sample menu</h1>
        <div className="filter">
          <button type="button" className="category-button filter-toggle" onClick={() => setShowFilters(!showFilters)}
            ref={filterButton} aria-expanded={showFilters} aria-controls="menu-categories">
            <TuneIcon fontSize="small" /> Filter: {selectedCategory}
          </button>
          <div className="category-menu" id="menu-categories" hidden={!showFilters}>
            {categories.map(category => (
              <button type="button" key={category} aria-pressed={selectedCategory === category}
                className={`category-button ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => {
                  setSelectedCategory(category);
                  setShowFilters(false);
                  filterButton.current?.focus();
                }}>
                {category}
              </button>
            ))}
          </div>
        </div>
        <ul className="menu-grid">
          {visibleItems.map(([image, name, category]) => (
            <CardItem key={image} src={`/images/${image}.jpeg`} text={name} label={category} />
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
