import React from 'react';
import './Button.css';
import { Link } from 'react-router-dom';

const STYLES = ['btn--primary', 'btn--outline'];
const SIZES = ['btn--medium', 'btn--large'];

export const Button = ({ children, onClick, buttonStyle, buttonSize, to }) => {
  const style = STYLES.includes(buttonStyle) ? buttonStyle : STYLES[0];
  const size = SIZES.includes(buttonSize) ? buttonSize : SIZES[0];
  const className = `btn btn-mobile ${style} ${size}`;

  return /^https:\/\//.test(to)
    ? <a href={to} className={className} onClick={onClick}>{children}</a>
    : <Link to={to} className={className} onClick={onClick}>{children}</Link>;
};
