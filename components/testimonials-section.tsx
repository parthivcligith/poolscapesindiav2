"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Rajesh Kumar",
    location: "Bangalore",
    rating: 5,
    text: "Poolscapes India transformed our backyard into a luxury resort. The readymade pool installation was seamless and the quality is outstanding. Highly recommended!",
  },
  {
    name: "Priya Sharma",
    location: "Thrissur",
    rating: 5,
    text: "The glass mosaic tiles and filtration system are top-notch. Professional service from consultation to completion. Our family loves the new pool!",
  },
  {
    name: "Arjun Nair",
    location: "Kollam",
    rating: 5,
    text: "Excellent craftsmanship and attention to detail. The team delivered exactly what they promised. Best pool company in Kerala!",
  },
]

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl font-black text-gray-900 mb-4 font-sans"
          >
            What Our Clients Say
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-1 bg-gradient-to-r from-[#c9b954] to-[#d4af37] mx-auto mb-6"
          ></motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto font-serif"
          >
            Discover why families across India trust Poolscapes for their dream pools
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotateY: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
                ease: "easeOut",
              }}
              whileHover={{
                y: -10,
                scale: 1.02,
                transition: { duration: 0.3 },
              }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 relative group"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 + 0.4 }}
                className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-[#c9b954] to-[#d4af37] rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300"
              >
                <Quote className="w-6 h-6 text-white" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 + 0.2 }}
                className="mb-6 pt-4"
              >
                <h4 className="font-bold text-gray-900 font-sans text-lg">{testimonial.name}</h4>
                <p className="text-[#c9b954] font-medium">{testimonial.location}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                className="flex mb-6"
              >
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, rotate: -180 }}
                    whileInView={{ opacity: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.2 + 0.4 + i * 0.1 }}
                  >
                    <Star className="w-5 h-5 fill-[#c9b954] text-[#c9b954] hover:scale-125 transition-transform duration-200" />
                  </motion.div>
                ))}
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 + 0.5 }}
                className="text-gray-600 leading-relaxed font-serif italic relative z-10"
              >
                "{testimonial.text}"
              </motion.p>

              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-[#c9b954]/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                initial={false}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
