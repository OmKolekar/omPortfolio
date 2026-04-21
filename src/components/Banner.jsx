import React from 'react';

import Image from '../assets/avatar.png';
import {FaGithub, FaLinkedinIn} from 'react-icons/fa';
import { TypeAnimation } from 'react-type-animation';
import {motion} from 'framer-motion';
import { fadeIn } from '../variants';
import { useNavigate } from 'react-router-dom';

const Banner = () => {
  const navigate = useNavigate();
  return (
    <section className='min-h-[85vh] lg:min-h-[78vh] flex items-center ' id='home'>
    <div className="container mx-auto">
      <div className='flex flex-col gap-y-8 lg:flex-row lg:items-center lg:gap-x-12'>
        {}
        <div className='flex-1 text-center font-secondary lg:text-left'>
            <motion.h1
              variants={fadeIn('up', 0.2)}
              initial='hidden'
              whileInView={'show'}
              viewport={{ once: false, amount: 0.7 }}
              className='text-[55px] font-bold leading-[0.8] lg:text-[110px] mb-4'>
              OM <span className="text-accent underline decoration-white/10">KOLEKAR</span>
            </motion.h1>
            <motion.div
              variants={fadeIn('up', 0.3)}
              initial='hidden'
              whileInView={'show'}
              viewport={{ once: false, amount: 0.7 }}
              className='mb-6 text-[36px] lg:text-[50px] font-secondary font-semibold uppercase leading-[1]'>
              <span className='text-white mr-4'>I am a</span>
              <TypeAnimation sequence={[
                'Developer',
                2000,
                'Designer',
                2000,
                'Creator',
                2000,
              ]}
                speed={50}
                className='text-accent'
                wrapper='span'
                repeat={Infinity}
              />

            </motion.div>
            <motion.p
              variants={fadeIn('up', 0.4)}
              initial='hidden'
              whileInView={'show'}
              viewport={{ once: false, amount: 0.7 }}
              className='mb-8 max-w-lg mx-auto lg:mx-0 text-white/80 font-secondary text-lg lg:text-xl'>
              Aspiring software developer with a strong foundation in computer science and web
              technologies, eager to contribute to innovative projects and grow in a dynamic
              development environment.
            </motion.p>
            <motion.div
              variants={fadeIn('up', 0.5)}
              initial='hidden'
              whileInView={'show'}
              viewport={{ once: false, amount: 0.3 }}
              className='flex max-w-max gap-x-6 items-center mb-12 mx-auto lg:mx-0'>
              <button 
                onClick={() => navigate('/contact')}
                className='btn btn-lg group'
              >
                Contact me
                <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </button>
              <a href='https://github.com/OmKolekar' target="_blank" rel="noreferrer" className='text-gradient btn-link border-b border-transparent hover:border-accent'>
                My Portfolio
              </a>
            </motion.div>
            {/* socials */}
            <motion.div
              variants={fadeIn('up', 0.6)}
              initial='hidden'
              whileInView={'show'}
              viewport={{ once: false, amount: 0.7 }}
              className='flex text-[24px] gap-x-6 max-w-max mx-auto lg:mx-0'>
              <a href='https://github.com/OmKolekar' target="_blank" rel="noreferrer" className="hover:text-accent transition-all duration-300 hover:scale-125">
                <FaGithub />
              </a>
              <a href='https://www.linkedin.com/in/omkolekar27' target="_blank" rel="noreferrer" className="hover:text-accent transition-all duration-300 hover:scale-125">
                <FaLinkedinIn />
              </a>
            </motion.div>
          </div>
          {/* image */}
          <motion.div
            variants={fadeIn('down', 0.4)}
            initial='hidden'
            whileInView={'show'}
            className='hidden lg:flex flex-1 max-w-[320px] lg:max-w-[482px]'
            animate={{
              y: [0, -20, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <img src={Image} alt='' className="drop-shadow-2xl brightness-110" />
          </motion.div>

      </div>
    </div>
  </section>
  );
};

export default Banner;
