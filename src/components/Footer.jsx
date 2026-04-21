import React from 'react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import Logo from '../assets/logo.svg';
import { Link as ScrollLink } from 'react-scroll';
import { useNavigate, useLocation } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isContactPage = location.pathname === '/contact';

  const handleNavClick = (section) => {
    if (isContactPage) {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(section);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 450);
    }
  };

  return (
    <footer className='py-12 pb-32 lg:pb-40 glass relative z-10'>
      <div className='container mx-auto'>
        <div className='flex flex-col lg:flex-row justify-between items-center gap-y-8 lg:gap-y-0'>
          
          {/* Logo & Brand */}
          <div className='flex flex-col items-center lg:items-start'>
           
            <p className='text-white/60 font-secondary text-center lg:text-left max-w-[250px]'>
              Building modern digital experiences with passion and precision.
            </p>
          </div>

          {/* Quick Links */}
          <div className='flex gap-x-12 font-primary text-sm uppercase tracking-wider text-white/80'>
            <div className='flex flex-col gap-y-4'>
              {isContactPage ? (
                <button onClick={() => handleNavClick('home')} className='hover:text-accent transition-all'>Home</button>
              ) : (
                <ScrollLink to='home' smooth={true} className='cursor-pointer hover:text-accent transition-all'>Home</ScrollLink>
              )}
              {isContactPage ? (
                <button onClick={() => handleNavClick('about')} className='hover:text-accent transition-all'>About</button>
              ) : (
                <ScrollLink to='about' smooth={true} offset={-50} className='cursor-pointer hover:text-accent transition-all'>About</ScrollLink>
              )}
            </div>
            <div className='flex flex-col gap-y-4'>
              {isContactPage ? (
                <button onClick={() => handleNavClick('services')} className='hover:text-accent transition-all'>Services</button>
              ) : (
                <ScrollLink to='services' smooth={true} offset={-50} className='cursor-pointer hover:text-accent transition-all'>Services</ScrollLink>
              )}
              <button 
                onClick={() => navigate('/contact')} 
                className={`hover:text-accent transition-all ${isContactPage ? 'text-accent' : ''}`}
              >
                Contact
              </button>
            </div>
          </div>

          {/* Socials & Copyright */}
          <div className='flex flex-col items-center lg:items-end gap-y-6'>
            <div className='flex gap-x-6 text-[24px]'>
              <a href='https://github.com/OmKolekar' target='_blank' rel='noreferrer' className='hover:text-accent transition-all hover:scale-110'>
                <FaGithub />
              </a>
              <a href='https://www.linkedin.com/in/omkolekar27' target='_blank' rel='noreferrer' className='hover:text-accent transition-all hover:scale-110'>
                <FaLinkedinIn />
              </a>
            </div>
            <p className='text-white/40 text-[12px] font-secondary tracking-widest uppercase'>
              © 2026 Om Kolekar. All Rights Reserved.
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
