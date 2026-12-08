import React from "react";
import Star from '../atoms/Star'
import './TestamonialBlock.css'
interface TestamonialProps {
  icon: string
  handle: string
  testamony: string
  rating: number
}
export default function TestamonialBlock({icon, handle, rating, testamony}: TestamonialProps) {
  return (
    <div className="testimonial_block">
      <div className="testamonial_block__top_section">
        <img src={icon} alt="" />
        <div className="testamonial_block__top_section_info">
          <h5>Name</h5>
          <p className='social_handle'>{handle }</p>
          <div className='rating'>
            {Array.from({ length: rating }, (_, i) => (
              <Star />
            ))}
          </div>
        </div>
      </div>
      <p className='testamonie'>{testamony}</p>
    </div>
  )
}