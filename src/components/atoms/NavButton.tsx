import { useEffect } from "react";
import './NavButton.css'

interface NavBtnProps {
  name: string,
  icon?: URL
}

export default function NavButton({name, icon}: NavBtnProps) {
  return (
    <>
      <li>
        <a
          href=""
          target="_blank"
        >
          <p>{name}</p>
        </a>
      </li>
    </>
  )
}
