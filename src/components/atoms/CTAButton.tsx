import { useEffect } from "react";
import NavButton from "./NavButton";
import "./CTAButton.css"
export default function CTAButton({ ...props }) {
  return (
    <button>
      <p>
        {props.name}
      </p>
    </button>
  )
}