import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';

function Placeholder({ title }) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <h1 className="font-heading text-4xl text-chocolate">{title}</h1>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />

        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Placeholder title="Our Cakes — Coming Soon" />} />
            <Route path="/about" element={<Placeholder title="Our Story — Coming Soon" />} />
            <Route path="/login" element={<Placeholder title="Sign In — Coming Soon" />} />
            <Route path="/cart" element={<Placeholder title="My Cart — Coming Soon" />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App;