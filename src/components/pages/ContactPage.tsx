import { useState, type ChangeEvent } from "react";
import heroImg from '../../assets/hero.png'
import reactLogo from '../../assets/react.svg'
import viteLogo from '../../assets/vite.svg'
import NavBar from '../molecules/NavBar'
import CTAButton from '../atoms/CTAButton'
import MenuItem from '../molecules/MenuItem'
import TestamonialBlock from '../molecules/TestamonialBlock'
import './ContactPage.css'
import Menu from "../organisms/Menu";
import Footer from "../organisms/Footer";


export default function Home() {
  const [count, setCount] = useState(0)

  interface TestamonyItem {
    id: number;
    icon: string;
    name: string;
    handle: string;
    rating: number;
    testamony: string; // Optional property
  }

  const testamonial_array: TestamonyItem[] = [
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

  // type tag = "Normal" | "Gluten Free" | "Nut Free" | "Vegan"
  // interface MenuItem {
  //   id: number;
  //   image: string;
  //   name: string;
  //   tags: tag[];
  //   price: number;
  //   description: string; // Optional property
  // }
  // 
  // const menu_array: MenuItem[] = [
  //   {
  //     id: 1,
  //     image: "src/assets/menu_images/cappuccino.jpg",
  //     name: "Cappuccino",
  //     tags: ["Gluten Free"],
  //     price: 4.50,
  //     description: "Rich espresso, steamed milk, and a layer of foam."
  //   },
  //   {
  //     id: 2,
  //     image: "src/assets/menu_images/cafe_latte.jpg",
  //     name: "Café Latte",
  //     tags: ["Normal", "Vegan"],
  //     price: 4.50,
  //     description: "Rich espresso with steamed milk and a silky layer of foam."
  //   },
  //   {
  //     id: 3,
  //     image: "src/assets/menu_images/berry_waffles.jpg",
  //     name: "Berry Waffles",
  //     tags: ["Normal", "Gluten Free"],
  //     price: 7.50,
  //     description: "Golden waffles with fresh strawberries, banana and a sweet drizzle."
  //   },
  //   {
  //     id: 4,
  //     image: "src/assets/menu_images/americano.jpg",
  //     name: "Americano",
  //     tags: ["Vegan"],
  //     price: 3.50,
  //     description: "Espresso diluted with hot water for a milder taste."
  //   },
  // ]

  type full_day_closed = 'closed'
  type day = 'Sunday'| 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday'

  interface opening_hour {
    id: number,
    day: day,
    open?: number,
    closed?: number,
    full_day_closed?: full_day_closed,
  }

  const opening_hours: opening_hour[] = [
    {
      id: 1,
      day: "Sunday",
      full_day_closed: "closed",
    },
    {
      id: 2,
      day: "Monday",
      open: 9,
      closed: 8,
    },
    {
      id: 3,
      day: "Tuesday",
      open: 9,
      closed: 8,
    },
    {
      id: 4,
      day: "Wednesday",
      open: 9,
      closed: 8,
    },
    {
      id: 5,
      day: "Thursday",
      open: 9,
      closed: 8,
    },
    {
      id: 6,
      day: "Friday",
      open: 9,
      closed: 8,
    },
    {
      id: 7,
      day: "Saturday",
      open: 9,
      closed: 12,
    },
  ]

  interface FormData {
    name: string,
    email: string,
    subject: string,
    message: string
  }

  const [formData, setFormData] = useState < FormData > ({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }
  
  return (
    <>
      <div className='navbar_container'>
        <NavBar />
      </div>
      <section id="contact_hero_section">
        <div className="contact_hero_section__info">
          <h2>Contact </h2>
          <h4>3670 North-Point av, Wellington, ON, Canada</h4>
          <h4>514 345 6789</h4>
          <h4>sunrisecafe@outlook.com</h4>
          <div className="opening_hours__container">
            <h3>Opening Hours</h3>
            <div className="opening_hours__list">
              {opening_hours.map((opening) => (
                <div className="opening_hour">
                  <p id="day">{opening.day}</p>
                  {opening.full_day_closed ?
                    (
                      <div className="hours">
                        <p>{opening.full_day_closed}</p>
                        <p></p>
                      </div>
                    ) :
                    <div className="hours">
                      <p>{opening.open}</p>
                      -
                      <p>{opening.closed}</p>
                    </div>
                  } 

                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
  
      <section className="contact_form__section">
        <h2>Contact & Catering Form</h2>
        <div className="contact_form__inputs">
          <form>
            <label htmlFor="name">Name:</label>
            <input
              id="name"
              type="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />
            {/*<button type="submit">Submit</button>*/}
          </form>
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

      <Footer />
    </>
  )
}