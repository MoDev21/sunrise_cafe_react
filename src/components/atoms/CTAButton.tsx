import { useEffect } from "react";
import NavButton from "./NavButton";
import "./CTAButton.css"
export default function CTAButton({ ...props }) {
  return (
    <button>
      <h4>
        {props.name}
      </h4>
    </button>
  )
}