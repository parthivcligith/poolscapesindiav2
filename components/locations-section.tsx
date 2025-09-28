"use client"

import { motion } from "framer-motion"
import { Phone, MapPin, Mail } from "lucide-react"

const locations = [
  {
    name: "Chalakkudy",
    phone: "+91 9895 706 799",
    address: "Thayyil Building Mini Nagar, Kalikalkunnu Elinjipra P.O, Chalakkudy Thrissur, Kerala - Pin 680721",
    email: "poolscapesindia@gmail.com",
  },
  {
    name: "Kollam",
    phone: "+91 9072 911 001",
    address: "Opposite Kumar Hospital High school junction",
    email: "poolscapesindia@gmail.com",
  },
  {
    name: "Thrissur",
    phone: "+91 9895 706 799",
    address: "Chereath Tower, NH47-Bypass signal jn, Marathakkara, Thrissur - 680306",
    email: "poolscapesindia@gmail.com",
  },
  {
    name: "Kozhikode",
    phone: "+91 7356395496",
    address: "H NO KB7/23/277 PANTHEERPADAM NEAR RELIANCE PETROL PUMP, KUNNAMANGALAM PIN 673571",
    email: "poolscapesindia@gmail.com",
  },
  {
    name: "Karnataka",
    phone: "+91 9895 706 799",
    address: "No 10/1LG, Halli, Near BEL Circle RMV 2nd Stage, Bangalore-94, Karnataka",
    email: "poolscapesindia@gmail.com",
  },
  {
    name: "Telangana",
    phone: "+91 9895 706 799",
    address: "Near international airport outer ring road Shamshabad, Hyderabad",
    email: "poolscapesindia@gmail.com",
  },
]

export default function LocationsSection() {
  return (
    <section id="locations" className="py-16 md:py-20 lg:py-20 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-12 md:mb-14 lg:mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-serif font-black text-3xl md:text-5xl lg:text-6xl mb-4 md:mb-5 lg:mb-6 text-foreground"
          >
            Our Locations
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-1 bg-primary mx-auto mb-4 md:mb-5 lg:mb-6"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-base md:text-lg lg:text-lg text-muted-foreground max-w-xl md:max-w-2xl lg:max-w-2xl mx-auto"
          >
            Reach out to any of our branches for personalized assistance
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7 lg:gap-8">
          {locations.map((location, index) => (
            <motion.div
              key={location.name}
              initial={{ opacity: 0, y: 50, rotateY: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              whileHover={{
                y: -10,
                scale: 1.02,
                rotateY: 2,
                transition: { duration: 0.3 },
              }}
              className="bg-white rounded-2xl p-6 md:p-7 lg:p-8 shadow-lg hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-primary/20 group"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                className="text-center mb-5 md:mb-6 lg:mb-6"
              >
                <motion.h3
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                  className="font-serif font-bold text-xl md:text-2xl lg:text-2xl text-foreground mb-2"
                >
                  {location.name}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.4 }}
                  className="text-xs md:text-sm lg:text-sm text-muted-foreground"
                >
                  Contact us via email to get quick response
                </motion.p>
              </motion.div>

              <div className="space-y-3 md:space-y-4 lg:space-y-4">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                  className="flex items-start gap-3 group-hover:scale-105 transition-transform duration-300"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.4 }}
                  >
                    <Phone className="h-4 w-4 md:h-5 md:w-5 lg:h-5 lg:w-5 text-primary mt-1 flex-shrink-0" />
                  </motion.div>
                  <span className="text-foreground font-medium text-sm md:text-base lg:text-base">
                    {location.phone}
                  </span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
                  className="flex items-start gap-3 group-hover:scale-105 transition-transform duration-300"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
                  >
                    <MapPin className="h-4 w-4 md:h-5 md:w-5 lg:h-5 lg:w-5 text-primary mt-1 flex-shrink-0" />
                  </motion.div>
                  <span className="text-xs md:text-sm lg:text-sm text-muted-foreground leading-relaxed">
                    {location.address}
                  </span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.5 }}
                  className="flex items-start gap-3 group-hover:scale-105 transition-transform duration-300"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.6 }}
                  >
                    <Mail className="h-4 w-4 md:h-5 md:w-5 lg:h-5 lg:w-5 text-primary mt-1 flex-shrink-0" />
                  </motion.div>
                  <a
                    href={`mailto:${location.email}`}
                    className="text-primary hover:text-primary/80 transition-colors duration-300 text-xs md:text-sm lg:text-sm font-medium"
                  >
                    {location.email}
                  </a>
                </motion.div>
              </div>

              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                initial={false}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
