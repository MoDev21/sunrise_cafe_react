import { useState } from "react";
import heroImg from '../../assets/hero.png'
import reactLogo from '../../assets/react.svg'
import viteLogo from '../../assets/vite.svg'
import NavBar from '../molecules/NavBar'
import CTAButton from '../atoms/CTAButton'
import MenuItem from '../molecules/MenuItem'
import TestamonialBlock from '../molecules/TestamonialBlock'
import './HomePage.css'
import Menu from "../organisms/Menu";


export default function Home() {
  const [count, setCount] = useState(0)
  interface MenuItem {
    id: number;
    icon: string;
    name: string;
    handle: string;
    rating: number;
    testamony: string; // Optional property
  }

  const testamonial_array: MenuItem[] = [
    {
      id: 1,
      icon: "src/assets/home_images/testamonials/elizeu-dias-2EGNqazbAMk-unsplash.jpg",
      name: "Derek",
      handle: "@dereknoworry",
      rating: 5,
      testamony: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus pharetra pellentesque risus, nec tempor ligula pharetra a. Etiam semper a tellus vehicula lobortis. Praesent in nibh at quam tincidunt cursus. Donec dictum commodo elementum. Praesent facilisis, mi sed vulputate commodo, elit elit imperdiet mi, in auctor urna tellus at mauris. Praesent facilisis, mi sed vulputate commodo, elit elit imperdiet mi, in auctor urna tellus at mauris."
    },
    {
      id: 2,
      icon: "src/assets/home_images/testamonials/kaung-minn-kent-6GwRTTKKUvc-unsplash.jpg",
      name: "Kaung",
      handle: "@kaungminn",
      rating: 4,
      testamony: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus pharetra pellentesque risus, nec tempor ligula pharetra a. Etiam semper a tellus vehicula lobortis. Praesent in nibh at quam tincidunt cursus. Donec dictum commodo elementum. Praesent facilisis, mi sed vulputate commodo, elit elit imperdiet mi, in auctor urna tellus at mauris. Praesent facilisis, mi sed vulputate commodo, elit elit imperdiet mi, in auctor urna tellus at mauris."
    },
    {
      id: 3,
      icon: "src/assets/home_images/testamonials/brooke-cagle-xpJqm-Om3vY-unsplash.jpg",
      name: "Kaung",
      handle: "@waterbuffalo",
      rating: 5,
      testamony: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus pharetra pellentesque risus, nec tempor ligula pharetra a. Etiam semper a tellus vehicula lobortis. Praesent in nibh at quam tincidunt cursus. Donec dictum commodo elementum. Praesent facilisis, mi sed vulputate commodo, elit elit imperdiet mi, in auctor urna tellus at mauris. Praesent facilisis, mi sed vulputate commodo, elit elit imperdiet mi, in auctor urna tellus at mauris."
    },
    {
      id: 4,
      icon: "src/assets/home_images/testamonials/paul-kapischka-M58gP7tAM54-unsplash.jpg",
      name: "Paul",
      handle: "@paulerika",
      rating: 4,
      testamony: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus pharetra pellentesque risus, nec tempor ligula pharetra a. Etiam semper a tellus vehicula lobortis. Praesent in nibh at quam tincidunt cursus. Donec dictum commodo elementum. Praesent facilisis, mi sed vulputate commodo, elit elit imperdiet mi, in auctor urna tellus at mauris. Praesent facilisis, mi sed vulputate commodo, elit elit imperdiet mi, in auctor urna tellus at mauris."
    }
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
  
          <div className='hero_section__btn_row'>
            < CTAButton name={'View Menu'} />
            < CTAButton name={'Visit Us Today'} />
          </div>
        </div>
      </section>
      <Menu />
      {/*<section className='specialties_menu_section'>
        <h2>Specialties</h2>
        <div className='special_menu_items__container'>
          <MenuItem />
          <MenuItem />
          <MenuItem />
          <MenuItem />
        </div>
        <CTAButton name={'Full Menu'} />
      </section>*/}
  
      <section className="about_us_home__section">
        <div className="about_us_home__detail_section">
          <h2>About us</h2>
          <h3>Step inside, settle in, and make yourself at home. From your first morning sip to a leisurely catch-up with friends, our café is a welcoming place to pause, connect, and enjoy the little moments.</h3>
          <CTAButton name={'Our Story'} />
        </div>
  
      </section>
  
      <section className="testimonial__section">
        <h2>Customer Reviews</h2>
        <div className="testimonial__section__testimonial__row">
          {testamonial_array.map((testamony) => (
            <TestamonialBlock icon={testamony.icon} handle={testamony.handle} rating={testamony.rating} testamony={testamony.testamony}/>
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