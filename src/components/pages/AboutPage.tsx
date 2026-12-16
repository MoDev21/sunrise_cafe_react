import { useState } from "react";
import heroImg from '../../assets/hero.png'
import reactLogo from '../../assets/react.svg'
import viteLogo from '../../assets/vite.svg'
import NavBar from '../molecules/NavBar'
import CTAButton from '../atoms/CTAButton'
import MenuItem from '../molecules/MenuItem'
import TestamonialBlock from '../molecules/TestamonialBlock'
import './AboutPage.css'
import Menu from "../organisms/Menu";
import Footer from "../organisms/Footer";
import Bean from "../../assets/about_images/commitments/bean.png"
import Cupcake from "../../assets/about_images/commitments/Cupcake.png"
import People from "../../assets/about_images/commitments/People.png"

// type IconLabel = 'bean' | 'cupcake' | 'people';


export default function About() {
  const [count, setCount] = useState(0)

  type icon =
    | {
        url: "src/assets/about_images/commitments/bean.png"
    }
    | {
        url: "src/assets/about_images/commitments/Cupcake.png"
    }
    | {
        url: "src/assets/about_images/commitments/People.png"
    }

  const bean: icon = { url: "src/assets/about_images/commitments/bean.png" }
  const cupcake: icon = { url: "src/assets/about_images/commitments/Cupcake.png" }
  const people: icon = { url: "src/assets/about_images/commitments/People.png" }

  // const icon_url: Record<IconLabel, string> = {
  //   bean: Bean,
  //   cupcake: Cupcake,
  //   people: People
  // }
  // 
  type HexColor = `#${string}`;
  interface CommitmentsItem {
    id: number;
    image: string;
    name: string;
    icon: string;
    description: string; // Optional property
    color: HexColor;
  }

  const commitments_array: CommitmentsItem[] = [
    {
      id: 1,
      image: "src/assets/about_images/commitments/beans_lots_of_em.jpg",
      name: "locally roasted beans",
      icon: "src/assets/about_images/commitments/bean.png",
      description: "Locally roasted beans bring rich aromas and fresh flavor to every cup, crafted close to home. We partner with local roasters who carefully select and roast small batches of premium beans, ensuring that every espresso shot and pour-over delivers a bold, vibrant taste you can feel good about enjoying every morning.",
      color: "#524646"
    },
    {
      id: 2,
      image: "src/assets/about_images/commitments/buncha_cupcakes.jpg",
      name: "fresh daily baking",
      icon: "src/assets/about_images/commitments/Cupcake.png",
      description: "Fresh daily baking is at the heart of our kitchen, filling the café with warm, irresistible scents each morning. From flaky golden croissants to house-made muffins and seasonal pastries, our bakers craft every treat from scratch daily using wholesome, quality ingredients.",
      color:"#F48B6C"
    },
    {
      id: 3,
      image: "src/assets/about_images/commitments/people_group.jpg",
      name: "community focus",
      icon: "src/assets/about_images/commitments/People.png",
      description: "Community focus drives everything we do, creating a welcoming space where neighbors can gather, connect, and feel right at home. We believe a great café is more than just good coffee—it's a vibrant neighborhood hub built on warm hospitality, local partnerships, and shared moments.",
      color:"#F7CD63"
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
        </div>
      </section>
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
  
      <section className="our_journey__section">
        <div className="our_journey__detail_section">
          <h2>About us</h2>
          <p>We believe a great café is more than a place to grab a coffee—it’s a place to feel at home. Our story is shaped by the everyday moments that bring people together: the first sip of a thoughtfully brewed cup, the comfort of something freshly baked, and a friendly face behind the counter. With locally roasted beans, daily baking, and a love for our community, we put care into the little things that make each visit special. Whether you’re stopping in on your morning walk or settling in for a long conversation, there’s always a place for you here. Crafted with care, served with a smile—that’s what we’re all about.
          <br /><br />
          -CEO Jude LaFernierre</p>
        </div>
        <div className="our_journey__gallery_section">
          <div className="founder__img">
            <img src="src/assets/about_images/people/ceo.jpg" alt="" />
          </div>
          <div className="worker__img">
            <img src="src/assets/about_images/people/worker.jpg" alt="" />
          </div>
          <div className="worker_working__img">
            <img src="src/assets/about_images/people/working.jpg" alt="" />
          </div>
        </div>
      </section>
  
      <section className="commitment__section">
        <h2>Our Commitments</h2>
        <div className="commitment__section_container">
          {commitments_array.map((commitment) => (
            <div
              className="commitment_card"
              style={{
                backgroundImage: `url('${commitment.image}')`
              }}
            >
              <div
                className="commitment_card__content"
                style={{
                  background: `linear-gradient(0deg, ${commitment.color} 50%, rgba(255, 255, 255, 0) 100%)`,
                  color: commitment.name === "community focus" ? '' : 'white'
                }}
              >
                <img src={commitment.icon} alt="" />
                <h4>{commitment.name}</h4>
                <p>{commitment.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="gallery_section">
        <h2>Gallery</h2>
        <div className="gallery_container">
          <div className="big_picture">
            <img src="src/assets/about_images/gallery/adrien-olichon-s640Zvexccc-unsplash.jpg" alt="" />
          </div>
          <div className="small_picture">
            <img src="src/assets/about_images/gallery/johan-mouchet-MEZ0rALHk24-unsplash.jpg" alt="" />
          </div>
          <div className="large_picture">
            <img src="src/assets/about_images/gallery/johan-mouchet-ttdlQ0Wgrp8-unsplash.jpg" alt="" />
          </div>
          <div className="big_picture_2">
            <img src="src/assets/about_images/gallery/fumiaki-hayashi-mz7hhAUODr8-unsplash.jpg" alt="" />
          </div>
          <div className="small_picture_2">
            <img src="src/assets/about_images/gallery/rod-long-I79Pgmhmy5M-unsplash.jpg" alt="" />
          </div>
          <div className="large_picture_2">
            <img src="src/assets/about_images/gallery/rr-abrot-pNIgH0y3upM-unsplash.jpg" alt="" />
          </div>

        </div>
      </section>


      <Footer />
    </>
  )
}