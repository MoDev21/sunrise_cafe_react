import { useEffect } from "react";
import "./MenuItem.css"

type tag = "Normal" | "Gluten Free" | "Nut Free" | "Vegan" 
interface MenuItem {
  id: number;
  image: string;
  name: string;
  tags: tag[];
  price: number;
  description: string; // Optional property
}

export default function MenuItem({id, image, name, tags, price, description}: MenuItem) {
  return (
    <div key={ id } className="menu_item">
      <div className='menu_item__image_container'>
        <img src={image} alt="" />
      </div>
      <div className="menu_item__detaile_container">
        <h4>{name}</h4>
        <div className="tags__container">
          {tags.map((tag) => (
            <div
              className="tag"
              style={{
                backgroundColor: tag === "Gluten Free" ? "#f0c97f" : tag === "Nut Free" ? "#9C9CAB" : tag === "Vegan" ? "#879A8D" : "#F8B298"
                // backgroundColor:tag === "Gluten Free" ? "#f0c97f" : tag === "Nut Free" ? "#F8B298" : tag === "Vegan" ? "#879A8D" : "#F8B298"
              }}
            >
              {tag}
            </div>
          ))}
        </div>

        <h5>{ description }</h5>
        <div className="buy_buttom__section">
          <button>Buy</button>
          <p className="price">{ price }$</p>
        </div>
      </div>
    </div>
  )
}