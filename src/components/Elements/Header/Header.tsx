import { useState } from "react";
import { NavLink } from 'react-router-dom';

import type { HeaderProps } from "../../App/App";

import './Header.css';

const Header = ({dark, toggleScreen}: HeaderProps) => {
  const [nav, setNav] = useState([
    {link: '/', text: 'Live-карта', isActive: true},
    {link: '/timeline', text: 'Таймлайн', isActive: false},
    {link: '/compare', text: 'Порівняння', isActive: false},
    {link: '/alerts', text: 'Сповіщення', isActive: false},
    {link: '/archive', text: 'Архів', isActive: false},
    {link: '/learn', text: 'Освіта', isActive: false},
    {link: '/data', text: 'Про дані', isActive: false},
  ]);

  const choosePage = (i: number) => {
    setNav(prev => {
      const currentNav = prev.map((item, id) => {
        if (id === i) {
          return {...item, isActive: true}
        } return {...item, isActive: false}
      });

      return currentNav;
    })
  }

  const headerStyle = dark ? {backgroundColor: '#12171f', borderBottom: '#2c3646'} : {};
  const colorLogo = dark ? {color: '#f1f5f9'} : {};
  const colorText = dark ? {color: '#8b97aa'} : {};
  const backgroundColor = dark ? {backgroundColor: '#f97316'} : {};
  const buttonStyles = dark ? {backgroundColor: '#1b222d', color: '#f1f5f9'} : {};

  const activeLink = dark ? 
    {backgroundColor: '#f97316', color: '#1a0e05', fontWeight: '600'} : 
    {backgroundColor: '#c2410c', color: '#fff', fontWeight: '600'};

  return (
    <header className="header" style={headerStyle}>
      <div className="logo">
        <span className="logo__mark" style={backgroundColor}/>
        <span className="logo__text" style={colorLogo}>Earth Pulse</span>
      </div>

      <nav className="nav" aria-label="Меню">
        {
          nav.map((item, i) => {
            const styles = item.isActive ? activeLink : colorText;

            return (
              <NavLink 
                to={item.link} 
                className="nav__link" 
                style={styles}
                onClick={() => choosePage(i)}>
                  {item.text}</NavLink>
            )
          })
        }
      </nav>

      <button className="theme-btn" onClick={toggleScreen} style={buttonStyles}></button>
    </header>
  );
}

export default Header;