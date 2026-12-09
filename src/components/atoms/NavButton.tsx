import { useEffect } from "react";
import './NavButton.css'
import { Link } from "react-router-dom";
interface NavBtnProps {
  name: string,
  icon?: URL,
  link: string
}

export default function NavButton({name, link, icon}: NavBtnProps) {
  return (
    <>
      <li>
        <Link
          to={link}
          target="_blank"
        >
          <p>{name}</p>
        </Link>
      </li>
    </>
  )
}
