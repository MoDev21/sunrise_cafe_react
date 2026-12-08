import { useEffect } from "react";
import "./MenuItem.css"

export default function MenuItem() {
  return (
    <div className="menu_item">
      <div className='menu_item__image_container'>
        <img src="src/assets/menu_images/cafe_americano.jpg" alt="" />
      </div>
      <div className="menu_item__detaile_container">
        <h4>Café Americano</h4>
        <div className="tag">Gluten Free</div>
        <h5>Rich espresso with hot water,<br /> a smooth finish and a bold aroma.</h5>
        <div className="buy_buttom__section">
          <button>Buy</button>
          <p className="price">3,50$</p>
        </div>
      </div>
    </div>
  )
}