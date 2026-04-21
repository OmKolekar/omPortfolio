import React from 'react';
// components
import Banner from './components/Banner';
import Header from './components/Header';
import Nav from './components/Nav';
import About from './components/About';
import Services from './components/Services';
import Work from './components/Work';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { BrowserRouter, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <div className='bg-site bg-no-repeat bg-cover overflow-hidden relative'>
      {/* Background Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[20%] right-[-10%] w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <BrowserRouter>
        <Header />
        <Nav />

        <div className="relative z-10">
          <Routes>
            {/* HOME PAGE */}
            <Route
              path="/"
              element={
                <>
                  <section id="home"><Banner /></section>
                  <section id="about"><About /></section>
                  <section id="services"><Services /></section>
                  <section id="work"><Work /></section>
                  <div className='h-[200px] lg:h-[400px]'></div>
                </>
              }
            />

            {/* CONTACT PAGE */}
            <Route path="/contact" element={<Contact />} />

          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </div>
  );
};



export default App;
