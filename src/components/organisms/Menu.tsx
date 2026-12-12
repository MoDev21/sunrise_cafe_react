import React from "react";
import MenuItem from '../molecules/MenuItem'
import "./Menu.css"

interface menu_props {
  menu_title: string,
  menu_array: any[],
  section_class: string,
  container_class: string
}

export default function Menu({menu_title, menu_array, section_class, container_class}:menu_props) {
  return (
    <section className={section_class}>
      <h2>{menu_title}</h2>
      <div className={container_class}>
        {menu_array.map((item) => (
          <MenuItem id={item.id} image={item.image} name={item.name} tags={item.tags} price={item.price} description={item.description} />
        ))}
      </div>
    </section>
  )
}