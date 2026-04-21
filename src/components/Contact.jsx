import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import { fadeIn } from '../variants';

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      'service_tgd5bkx',     // ✅ your service ID
      'template_o9jaeuj',    // ✅ your template ID
      form.current,
      'vYaT7MvShMXINF6JI'      // 🔑 paste your public key here
    )
    .then(() => {
      alert('Message sent successfully ✅');
      form.current.reset(); // optional
    })
    .catch((error) => {
      console.log(error);
      alert('Failed to send ❌');
    });
  };

  return (
<section className='min-h-screen flex items-center py-20' id='contact'>      <div className="container mx-auto">
        <div className='flex flex-col lg:flex-row'>

          {/* Left Text */}
          <motion.div
  variants={fadeIn('right',0.3)}
  initial='hidden'
  whileInView={'show'}
  viewport={{once:false, amount:0.3}}
  className='flex-1 flex flex-col justify-center items-start text-white px-6'
>
  <h4 className='text-lg text-pink-400 mb-3 tracking-wider'>
    Get in touch
  </h4>

  <h2 className='text-4xl lg:text-7xl font-bold leading-tight'>
    Let's work <br /> together!
  </h2>
</motion.div>

          {/* Form */}
          <motion.form
  ref={form}
  onSubmit={sendEmail}
  variants={fadeIn('left',0.3)}
  initial='hidden'
  whileInView={'show'}
  viewport={{once:false, amount:0.3}}
  className='flex-1 bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl flex flex-col gap-y-6 p-8 shadow-xl'
>

  <input
    type="text"
    name="user_name"
    placeholder="Your Name"
    className="w-full p-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-gray-300 focus:outline-none focus:border-accent"
    required
  />

  <input
    type="email"
    name="user_email"
    placeholder="Your Email"
    className="w-full p-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-gray-300 focus:outline-none focus:border-accent"
    required
  />

  <textarea
    name="message"
    placeholder="Your Message"
    className="w-full p-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-gray-300 h-40 resize-none focus:outline-none focus:border-accent"
    required
  />

  <button
    type="submit"
    className="w-full bg-gradient-to-r from-pink-500 to-cyan-500 text-white py-4 rounded-lg font-semibold hover:scale-105 transition"
  >
    Send Message
  </button>

</motion.form>

        </div>
      </div>
    </section>
  );
};

export default Contact;