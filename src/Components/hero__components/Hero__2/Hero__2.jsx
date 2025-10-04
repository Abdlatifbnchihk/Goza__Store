import React from 'react'
import { useState, useEffect } from "react"

// icons
import { FaChevronLeft, FaChevronRight  } from "react-icons/fa6";

// IMAPORT IMAGES
import imag__1 from "./../../../assets/images/slide-02.jpg"
import imag__2 from "./../../../assets/images/slide-03.jpg"
import imag__3 from "./../../../assets/images/slide-04.jpg"

const heroSlides = [
  {
    id: 1,
    title: "Woman Collection 2025",
    description: "NEW SEASON",
    image: {imag__1},
  },
  {
    id: 2,
    title: "Man New-Season",
    description: "JACKETS & COATS",
    image: {imag__2},
  },
  {
    id: 3,
    title: "Woman Collection 2025",
    description: "NEW ARRIVAIS",
    image: {imag__3},
  },
]

function Hero__2() {
    const [currentSlide, setCurrentSlide] = useState(0)
      
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
        }, 5000)
      
        return () => clearInterval(timer)
    }, [])
      
    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }
      
    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
    }
      
    const goToSlide = (index) => {
        setCurrentSlide(index)
    }
      
    const currentHero = heroSlides[currentSlide]

    return (
      <section className="relative overflow-hidden" id="home">
              <div
                  className="w-full h-screen flex items-center justify-start transition-all duration-700"
                  style={{
                  backgroundImage: `url(${Object.values(currentHero.image)[0]})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  }}
              >
                  <div className="p-8 text-black px-6 select-none">
                      <h2 className="text-[20px] md:text-2xl mb-6">{currentHero.title}</h2>
                      <h1 className="text-xl font-bold md:text-6xl mb-6">{currentHero.description}</h1>
                      <button className="px-8 py-3 bg-[#6c7ae0] text-white rounded-full hover:bg-black cursor-pointer transition">Shop Now</button>
                  </div>
              </div>
              {/* Slider Controls */}
              <button
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-70 rounded-full p-4 shadow hover:bg-opacity-100 transition cursor-pointer hover:text-[#6c7ae0]"
                  onClick={prevSlide}
                  aria-label="Previous Slide"
              >
                  <FaChevronLeft />
              </button>
              <button
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-70 rounded-full p-4 shadow hover:bg-opacity-100 transition cursor-pointer hover:text-[#6c7ae0]"
                  onClick={nextSlide}
                  aria-label="Next Slide"
              >
                  <FaChevronRight />
              </button>
              {/* Dots */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
                  {heroSlides.map((slide, idx) => (
                  <button
                      key={slide.id}
                      className={`w-3 h-3 rounded-full cursor-pointer ${currentSlide === idx ? 'bg-[#6c7ae0]' : 'bg-white'} border border-[#6c7ae0] transition`}
                      onClick={() => goToSlide(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                  />
                  ))}
              </div>
        </section>
    )
}

export default Hero__2