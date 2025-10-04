import React from 'react'
import Header from './Header'
import { HeroSection } from './Home'
import Banner from './Banner'
import Products from './Products'
import Footer from './Footer'

export default function Hero__Section() {
  return (
    <div>
      <Header />
      <HeroSection />
      <Banner />
      <Products />
      <Footer />
    </div>
  )
}
