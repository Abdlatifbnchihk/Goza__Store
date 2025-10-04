import React from 'react'
import Header from '../Header'
import Header__Bottom from './Header__Bottom'
import Contact__form from './Contact__form'
import Location__map from './Location__map'
import Footer from '../Footer'

function Contact__Main() {
  return (
    <div>
        <Header />
        <Header__Bottom />
        <Contact__form />
        <Location__map />
        <Footer />
    </div>
  )
}

export default Contact__Main