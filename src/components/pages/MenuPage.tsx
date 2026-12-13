import { useState } from "react";
import heroImg from '../../assets/hero.png'
import reactLogo from '../../assets/react.svg'
import viteLogo from '../../assets/vite.svg'
import NavBar from '../molecules/NavBar'
import CTAButton from '../atoms/CTAButton'
import TestamonialBlock from '../molecules/TestamonialBlock'
import Menu from "../organisms/Menu";
import "./MenuPage.css"

type tag = "Normal" | "Gluten Free" | "Nut Free" | "Vegan" 
interface MenuItem {
  id: number;
  image: string;
  name: string;
  tags: tag[];
  price: number;
  description: string; // Optional property
}

const special_menu_array: MenuItem[] = [
  {
    id: 1,
    image: "src/assets/menu_images/cappuccino.jpg",
    name: "Cappuccino",
    tags: ["Gluten Free"],
    price: 4.50,
    description: "Rich espresso, steamed milk, and a layer of foam."
  },
  {
    id: 2,
    image: "src/assets/menu_images/cafe_latte.jpg",
    name: "Café Latte",
    tags: ["Normal", "Vegan"],
    price: 4.50,
    description: "Rich espresso with steamed milk and a silky layer of foam."
  },
  {
    id: 3,
    image: "src/assets/menu_images/berry_waffles.jpg",
    name: "Berry Waffles",
    tags: ["Normal", "Gluten Free"],
    price: 7.50,
    description: "Golden waffles with fresh strawberries, banana and a sweet drizzle."
  },
  {
    id: 4,
    image: "src/assets/menu_images/americano.jpg",
    name: "Americano",
    tags: ["Vegan"],
    price: 3.50,
    description: "Espresso diluted with hot water for a milder taste."
  },
]


const menu_array: MenuItem[] = [
  {
    id: 1,
    image: "src/assets/menu_images/cappuccino.jpg",
    name: "Cappuccino",
    tags: ["Gluten Free"],
    price: 4.50,
    description: "Rich espresso, steamed milk, and a layer of foam."
  },
  {
    id: 2,
    image: "src/assets/menu_images/cafe_latte.jpg",
    name: "Café Latte",
    tags: ["Normal", "Vegan"],
    price: 4.50,
    description: "Rich espresso with steamed milk and a silky layer of foam."
  },
  {
    id: 3,
    image: "src/assets/menu_images/berry_waffles.jpg",
    name: "Berry Waffles",
    tags: ["Normal", "Gluten Free"],
    price: 7.50,
    description: "Golden waffles with fresh strawberries, banana and a sweet drizzle."
  },
  {
    id: 4,
    image: "src/assets/menu_images/americano.jpg",
    name: "Americano",
    tags: ["Vegan"],
    price: 3.50,
    description: "Espresso diluted with hot water for a milder taste."
  },
  {
    id: 5,
    image: "src/assets/menu_images/blueberry_cake.jpg",
    name: "Blueberry Cake",
    tags: ["Normal", "Gluten Free"],
    price: 6.50,
    description: "Soft cake layered with cream, fresh blueberries and crunchy nuts."
  },
  {
    id: 6,
    image: "src/assets/menu_images/chai_latte.jpg",
    name: "Chai Latte",
    tags: ["Normal", "Vegan"],
    price: 4.25,
    description: "Spiced black tea with steamed milk and honey."
  },
  {
    id: 7,
    image: "src/assets/menu_images/cinnamon_roll.jpg",
    name: "Cinnamon Roll",
    tags: ["Gluten Free"],
    price: 4.25,
    description: "Cinnamon swirl with cream cheese icing."
  },
  {
    id: 8,
    image: "src/assets/menu_images/mocha.jpg",
    name: "Mocha",
    tags: ["Gluten Free"],
    price: 5.25,
    description: "Espresso, chocolate syrup, and whipped cream."
  },
  {
    id: 9,
    image: "src/assets/menu_images/espresso.jpg",
    name: "Espresso",
    tags: ["Vegan"],
    price: 2.50,
    description: "A concentrated shot of pure coffee."
  },
  {
    id: 10,
    image: "src/assets/menu_images/london_fog.jpg",
    name: "London Fog",
    tags: ["Nut Free"],
    price: 5.50,
    description: "Earl Grey tea, vanilla, and steamed milk."
  },
  {
    id: 11,
    image: "src/assets/menu_images/croissant.jpg",
    name: "Croissant",
    tags: ["Normal"],
    price: 3.50,
    description: "Flaky, buttery layers with a golden crust."
  },
  {
    id: 12,
    image: "src/assets/menu_images/iced_espresso.jpg",
    name: "Iced Espresso",
    tags: ["Vegan"],
    price: 4.25,
    description: "Espresso poured over cold milk and ice."
  },
  {
    id: 13,
    image: "src/assets/menu_images/blueberry_muffin.jpg",
    name: "Blueberry Muffin",
    tags: ["Normal", "Gluten Free"],
    price: 3.75,
    description: "Plant-based muffin with juicy blueberries."
  },
  {
    id: 14,
    image: "src/assets/menu_images/yogurt_parfait.jpg",
    name: "Yogurt Parfait",
    tags: ["Gluten Free"],
    price: 5.50,
    description: "Greek yogurt, GF granola, and berries."
  },
  {
    id: 15,
    image: "src/assets/menu_images/avocado_toast.jpg",
    name: "Avocado Toast",
    tags: ["Vegan"],
    price: 6.00,
    description: "Sourdough, avocado, and chili flakes."
  },
  {
    id: 16,
    image: "src/assets/menu_images/fresh_lemonade.jpg",
    name: "Fresh Lemonade",
    tags: ["Vegan"],
    price: 4.50,
    description: "Homemade lemonade made with real sugar and lemons."
  },
  {
    id: 17,
    image: "src/assets/menu_images/matcha_green_tea.jpg",
    name: "Matcha Green Tea",
    tags: ["Vegan"],
    price: 4.00,
    description: "Bright, grassy green tea with a vibrant green hue."
  },
  {
    id: 18,
    image: "src/assets/menu_images/lentil_soup.jpg",
    name: "Lentil Soup",
    tags: ["Vegan"],
    price: 6.50,
    description: "Red lentils and vegetables with crusty bread."
  },
  {
    id: 19,
    image: "src/assets/menu_images/cafe_americano.jpg",
    name: "Café Americano",
    tags: ["Vegan"],
    price: 3.50,
    description: "Rich espresso with hot water, a smooth finish and a bold aroma."
  },
  {
    id: 20,
    image: "src/assets/menu_images/hot_chocolate.jpg",
    name: "Hot Chocolate",
    tags: ["Normal", "Vegan"],
    price: 3.50,
    description: "Rich, creamy hot chocolate with a velvety finish and a touch of cocoa."
  },
  {
    id: 21,
    image: "src/assets/menu_images/grilled_chicken_wrap.jpg",
    name: "Grilled Chicken Wrap",
    tags: ["Gluten Free"],
    price: 8.50,
    description: "Grilled chicken and greens in a wheat wrap."
  },
  {
    id: 22,
    image: "src/assets/menu_images/chicken_caesar_wrap.jpg",
    name: "Chicken Caesar Wrap",
    tags: ["Nut Free"],
    price: 8.50,
    description: "Chicken, romaine, and Parmesan in a wrap."
  },
  {
    id: 23,
    image: "src/assets/menu_images/classic_cheeseburger.jpg",
    name: "Classic Cheeseburger",
    tags: ["Normal", "Gluten Free"],
    price: 8.00,
    description: "Beef, cheddar, lettuce, tomato, and house sauce on brioche."
  },
  {
    id: 24,
    image: "src/assets/menu_images/quinoa_salad_bowl.jpg",
    name: "Quinoa Salad Bowl",
    tags: ["Vegan"],
    price: 9.00,
    description: "Quinoa, roast vegetables, and lemon dressing."
  },
  {
    id: 25,
    image: "src/assets/menu_images/turkey_avocado_sandwich.jpg",
    name: "Turkey & Avocado Sandwich",
    tags: ["Vegan"],
    price: 8.00,
    description: "Turkey, avocado, and tomato on sourdough."
  },
]

export default function Home() {
  const [count, setCount] = useState(0)

  
  return (
    <>
      <div className='navbar_container'>
        <NavBar />
      </div>
      <section id="menu_header">
        <div className="menu_header_content">
          <h1>Autumn Special</h1>
          <div
            style={{
              marginBottom:"20px"
            }}>
              <p>
                From sept 28 to nov 3
              </p>
          </div>
          <Menu menu_title={""} menu_array={special_menu_array} section_class={"seansonal_special_section"} container_class={"menu_items__container"}/>
        </div>
        <img className="header_bg_image" src="src/assets/menu_images/header/Group16.png" alt="" />
      </section>
      <Menu menu_title={"Menu"} menu_array={menu_array} section_class={"menu_section"} container_class={"menu_items__container"}/>


      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}