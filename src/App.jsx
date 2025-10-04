import './App.css';
import Main from './Components/Main';
import Home3 from './Components/hero__components/Hero__1/Home__3';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home__2 from './Components/hero__components/Hero__2/Home__2';
import Shoop from './Components/Shoop__Components/Shoop';
import Features from './Components/Feature/Features';
import Blog from './Components/Blog/Blog';
import About__Main from './Components/About/About__Main';
import Contact__Main from './Components/Contact/Contact__Main';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/home3" element={<Home3 />} />
        <Route path="/Home__2" element={<Home__2 />} />
        <Route path="/shoop" element={<Shoop />} />
        <Route path="/features" element={<Features />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/about" element={<About__Main />} />
        <Route path="/contact" element={<Contact__Main />} />
        {/* Add more routes here, e.g. <Route path="/products" element={<Products />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
