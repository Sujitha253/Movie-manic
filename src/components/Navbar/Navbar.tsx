import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';
import Fire from '../../assets/fire.png';
import Star from '../../assets/glowing-star.png';
import Party from '../../assets/partying-face.png';
const Navbar = () => {
  return (
    <nav className="Navbar">
      <h1>MovieManiac</h1>

      <div className="navbar_links">
        <NavLink to="/">
          Popular <img src={Fire} className="navbar_emoji" />
        </NavLink>
        <NavLink to="/top-rated">
          Top Rated <img src={Star} className="navbar_emoji" />
        </NavLink>
        <NavLink to="/upcoming">
          Upcoming <img src={Party} className="navbar_emoji" />
        </NavLink>
      </div>
    </nav>
  );
};
export default Navbar;
