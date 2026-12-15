import { useEffect } from "react";
import NavButton from "../atoms/NavButton";
import "./NavBar.css"
import Logo from '../../assets/SunriseCafeLogo.png'
export default function NavBar() {
  return (
    <nav>
      <img
          src={Logo}
          alt="React Logo"
          style={{ height: '40px' }}
      />
      <ul>
        <NavButton name="Home" link="/"/>
        <NavButton name='Menu' link="/menu"/>
        <NavButton name='About' link="/about"/>
        <NavButton name='Contact' link="/contact"/>
      </ul>
    </nav>
  )
}
