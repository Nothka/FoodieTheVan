import React, {useState,useEffect} from 'react'
import { Link } from 'react-router-dom'
import { ORDER_URL } from '../restaurant';
import { Button } from './Button';
import './Navbar.css';
import logo from '../foodie-logo.png';

function Navbar() {
    const [click,setClick] = useState(false);
    const [button,setButton] = useState(true);

    const handleClick = () => setClick(!click);
    const closeMobileMenu = () => setClick(false);


    const showButton = () =>{
        if(window.innerWidth <= 991){
            setButton(false);
        } else {
            setButton(true);
        }
    };


    useEffect(()=>{
        showButton();
        window.addEventListener('resize', showButton);
        return () => window.removeEventListener('resize', showButton);
    },[]);


  return (
    <>
    <nav className='navbar'>
        <div className='navbar-container'>
          <Link to="/" className='navbar-logo'>
          <img className='logo' src={logo} alt="Logo" />
            <p className='a'> Foodie </p>
          </Link>
          <button type="button" className="menu-icon" onClick={handleClick}
            aria-label="Toggle navigation" aria-expanded={click} aria-controls="primary-navigation">
            <i aria-hidden="true" className={click ? 'fas fa-times' : 'fas fa-bars'} />
          </button>
          <ul id="primary-navigation" className={click ? 'nav-menu active' : 'nav-menu'}>
            <li className='nav-item'>
              <Link to='/' className='nav-links' onClick={closeMobileMenu}>
                Home
              </Link>
            </li>
            <li className='nav-item'>
              <Link
                to='/menu'
                className='nav-links'
                onClick={closeMobileMenu}
              >
                Menu
              </Link>
            </li>
            <li className='nav-item'>
              <Link
                to='/contact'
                className='nav-links'
                onClick={closeMobileMenu}
              >
                Contact
              </Link>
            </li>

            <li>
              <a
                href={ORDER_URL}
                className='nav-links-mobile'
                onClick={closeMobileMenu}
              >
                Order Now
              </a>
            </li>
          </ul>
          {button && <Button to={ORDER_URL} buttonStyle={'btn--outline'}>Order Now</Button>}
        </div>
    </nav>
    
    </>
  );
}

export default Navbar;