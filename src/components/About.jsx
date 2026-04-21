import React from 'react';

import CountUp from 'react-countup';

import { useInView } from 'react-intersection-observer';

import {motion} from 'framer-motion';

import {fadeIn} from '../variants';

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.5,
  });
  return (
  <section className='section' id='about' ref ={ref}>
    <div className="container mx-auto">
      <div className='flex flex-col gap-y-10 lg:flex-row lg:items-center lg:gap-x-20 lg:gap-y-0 h-screen'>
        
         {/*text*/}
        <motion.div 
        variants={fadeIn('right',0.3)}
        initial='hidden'
        whileInView={'show'}
        viewport={{once:false, amount:0.3}}
        
        className='flex-1'>
          <h2 className='h2 text-accent'>About me.</h2>
          <h3 className='h3 mb-4 text-white/90'>I am a <span className="text-accent underline decoration-white/20 uppercase tracking-widest">Full Stack Developer</span>.</h3>
          <p className='mb-8 text-white/70 max-w-[600px] leading-relaxed'>
            I am a motivated Full Stack Developer with a strong foundation in both front-end and back-end development.
             I enjoy building clean and user-friendly interfaces, as well as writing efficient, structured code for server-side
              logic and databases. I am eager to learn new technologies and improve my skills through real-world projects and teamwork.
          </p>
          {/*stats*/}
          <div className='flex gap-x-6 lg:gap-x-10 mb-12'>
            <div className="glass px-6 py-4 rounded-2xl flex flex-col items-center min-w-[120px] transition-transform hover:scale-105">
              <div className='text-[36px] font-tertiary text-gradient mb-1'>
                {inView ? <CountUp start={0} end={22} duration={3} /> : null}+
              </div>
              <div className='font-primary text-[12px] uppercase tracking-[2px] text-white/60'>
                Years Old
              </div>
            </div>
            
            <div className="glass-accent px-6 py-4 rounded-2xl flex flex-col items-center min-w-[120px] transition-transform hover:scale-105">
              <div className='text-[36px] font-tertiary text-accent mb-1'>
                {inView ? <CountUp start={0} end={15} duration={3} /> : null}+
              </div>
              <div className='font-primary text-[12px] uppercase tracking-[2px] text-white/60'>
                Projects
              </div>
            </div>
          </div>
        </motion.div>
        {/*img*/}
        <motion.div 
        variants={fadeIn('left',0.5)}
        initial='hidden'
        whileInView={'show'}
        viewport={{once:false, amount:0.3}}
        className='flex-1 bg-about bg-contain bg-no-repeat h-[610px] bg-top mix-blend-lighten opacity-80'>
        </motion.div>

        </div>

    </div>
    
    </section>
  );
};

export default About;
