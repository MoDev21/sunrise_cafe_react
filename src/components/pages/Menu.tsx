import { useState } from "react";
import heroImg from '../../assets/hero.png'
import reactLogo from '../../assets/react.svg'
import viteLogo from '../../assets/vite.svg'
import NavBar from '../molecules/NavBar'
import CTAButton from '../atoms/CTAButton'
import MenuItem from '../molecules/MenuItem'
import TestamonialBlock from '../molecules/TestamonialBlock'



export default function Home() {
  const [count, setCount] = useState(0)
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
  
  return (
    <>
      <div className='navbar_container'>
        <NavBar />
      </div>
      <section id="center">
        <div>
          <h1>Start Your <br /> Morning <br /> Bright</h1>
          <div
            style={{
              marginBottom:"20px"
            }}>
              <p>
                Handcrafted coffee and freshly <br/> baked treats, served warm <br/> every day.
              </p>
          </div>
        </div>
      </section>
      <section className='specialties_menu_section'>
        <h2>Specialties</h2>
        <div className='special_menu_items__container'>
          {menu_array.map((item) => (
            <MenuItem id={item.id} image={item.image} name={item.name} tags={item.tags} price={item.price} description={item.description} />
          ))}
        </div>
      </section>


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