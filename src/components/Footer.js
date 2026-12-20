import React from 'react'
import { ORDER_URL } from '../restaurant';
import { Button } from './Button';
import './Footer.css';
import Maps from './Maps';
import { Link } from 'react-router-dom';

function Footer() {
    const currentYear = new Date().getFullYear();
  return (
    
    <div className='footer-container'>
    <section className='footer-subscription'>
      <p className='footer-subscription-heading'>Find Foodie The Van</p>
      <Button to={ORDER_URL} buttonStyle='btn--outline'>View on Wolt</Button>
      <div className='maps'>
      <Maps></Maps>
      </div>
    </section>
    <small className='website-rights'>Foodie The Van · Portfolio concept · {currentYear} </small>
    <div className='social-icons'>
            <Link
              className='social-icon-link facebook'
              to='https://www.facebook.com/p/Foodie-The-Van-100075875232574/'
              target='_blank'
              aria-label='Facebook'
            >
              <i className='fab fa-facebook-f' />
            </Link>
            <Link
              className='social-icon-link instagram'
              to='https://www.instagram.com/foodie.the.van/'
              target='_blank'
              aria-label='Instagram'
            >
              <i className='fab fa-instagram' />
            </Link>
            <Link
              className='social-icon-link tiktok'
              to='https://www.tiktok.com/@foodiethevan.ro'
              target='_blank'
              aria-label='Tiktok'
            >
              <i className='fab fa-tiktok' />
            </Link>
          </div>

          <div className='contact-us'>
            <p>Restaurant phone: 0753 035 555</p>
            </div>
  </div>
);
}


export default Footer;




