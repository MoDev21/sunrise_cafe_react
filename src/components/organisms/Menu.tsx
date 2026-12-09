import React from "react";
import MenuItem from '../molecules/MenuItem'
type tag = "Normal" | "Gluten Free" | "Nut Free" | "Vegan" 
interface MenuItem {
  id: number;
  image: string;
  name: string;
  tags: tag[];
  price: number;
  description: string; // Optional property
}

const menu_array: MenuItem[] = [
  {
    id: 1,
    image: "src/assets/menu_images/cafe_americano.jpg",
    name: "Café Americano",
    tags: ["Normal", "Vegan"],
    price: 3.50,
    description: "Rich espresso with hot water, a smooth finish and a bold aroma.."
  },
  {
    id: 2,
    image: "src/assets/menu_images/cafe_americano.jpg",
    name: "Café Americano",
    tags: ["Normal", "Vegan"],
    price: 3.50,
    description: "Rich espresso with hot water, a smooth finish and a bold aroma.."
  },
  {
    id: 2,
    image: "src/assets/menu_images/cafe_americano.jpg",
    name: "Café Americano",
    tags: ["Normal", "Vegan"],
    price: 3.50,
    description: "Rich espresso with hot water, a smooth finish and a bold aroma.."
  },
]


export default function Menu() {
  return (
    <section className='specialties_menu_section'>
      <h2>Specialties</h2>
      <div className='special_menu_items__container'>
        {menu_array.map((item) => (
          <MenuItem id={item.id} image={item.image} name={item.name} tags={item.tags} price={item.price} description={item.description} />
        ))}
      </div>
    </section>
  )
}