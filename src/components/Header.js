import React from 'react';
import './Header.css';
import Button from './common/Button';

export default function Header() {
  return (
    <header className="header">
      <div className="logo">ReactLearn</div>

      <nav>
        <ul className="nav-list">
          <li>
            <a href="/">Home</a>
          </li>

          <li>
            <a href="/about">About</a>
          </li>

          <li>
            <a href="/service">Services</a>
          </li>

          <li>
            <a href="/contact">Contact</a>
          </li>

          <li>
             <Button value={"Login"}/>
          </li>
        </ul>
       
      </nav>
    </header>
  );
}