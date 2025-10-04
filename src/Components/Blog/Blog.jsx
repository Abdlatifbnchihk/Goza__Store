import React from 'react'
import Header from '../Header'
import Header__Bottom from './Header__Bottom'
import Blog__Comntent from './Blog__Comntent'
import Footer from '../Footer'

function Blog() {
  return (
    <div>
        <Header />
        <Header__Bottom />
        <Blog__Comntent />
        <Footer />
    </div>
  )
}

export default Blog