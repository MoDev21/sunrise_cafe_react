import { useEffect } from "react";
import NavButton from "../atoms/NavButton";
import "./NavBar.css"
import reactLogo from '../../assets/react.svg'
export default function NavBar() {
  return (
    <nav>
      <img
          src={reactLogo}
          alt="React Logo"
          style={{ height: '40px' }}
      />
      <ul>
        <NavButton name="Home"/>
        <NavButton name='Menu'/>
        <NavButton name='About'/>
        <NavButton name='Contact'/>
      </ul>
    </nav>
  )
}
