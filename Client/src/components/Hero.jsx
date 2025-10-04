import React from 'react'
import { motion } from 'framer-motion'
import { assets } from '../assets/frontend_assets/assets'

const Hero = () => {
  return (
    <div className="flex flex-col sm:flex-row border border-gray-400 overflow-hidden">
      {/* Left side */}
      <motion.div
        className="w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className="text-[#414141] space-y-4 px-4">
          <div className="flex items-center gap-2">
            <motion.p
              className="w-8 md:w-11 h-[2px] bg-[#414141]"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            />
            <p className="font-medium text-sm md:text-base tracking-wide">
              OUR BESTSELLERS
            </p>
          </div>

          <h1 className="prata-regular text-3xl sm:py-3 lg:text-5xl leading-relaxed">
            Latest Arrivals
          </h1>

          <motion.div
            className="flex items-center gap-2 cursor-pointer group"
            whileHover={{ x: 5 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <p className="font-semibold text-sm md:text-base group-hover:text-gray-700">
              SHOP NOW
            </p>
            <motion.p
              className="w-8 md:w-11 h-[2px] bg-[#414141]"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Right side image with zoom-in effect */}
      <motion.img
        src={assets.hero_img}
        className="w-full sm:w-1/2 object-cover"
        initial={{ scale: 1.1, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: 'easeOut' }}
      />
    </div>
  )
}

export default Hero
