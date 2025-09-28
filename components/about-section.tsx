"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Award, Users, Clock, Star } from "lucide-react"

const stats = [
  { icon: Award, number: "15+", label: "Years Experience" },
  { icon: Users, number: "500+", label: "Happy Clients" },
  { icon: Clock, number: "1000+", label: "Projects Completed" },
  { icon: Star, number: "4.9", label: "Client Rating" },
]

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-muted/30 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-serif font-black text-4xl md:text-5xl mb-6 text-foreground"
            >
              Hello There
              <br />
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-primary"
              >
                We Are Poolscapes India
              </motion.span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg text-muted-foreground mb-6 leading-relaxed"
            >
              Poolscapes India is a leading swimming pool construction and manufacturing company, offering
              custom-designed pools and complete pool solutions across India and internationally.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg text-muted-foreground mb-8 leading-relaxed"
            >
              We specialize in pool tiles, liners, filters, and readymade swimming pools for fast, high-quality
              installations. With a strong presence in Kerala and a growing global footprint, we deliver expert
              craftsmanship, durable materials, and innovative designs for residential, commercial, and hospitality
              projects.
            </motion.p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 30, scale: 0.8 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="text-center"
                  >
                    <motion.div
                      initial={{ rotate: -180, scale: 0 }}
                      whileInView={{ rotate: 0, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                      className="mx-auto mb-2 p-3 rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center"
                    >
                      <IconComponent className="h-6 w-6 text-primary" />
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                      className="font-serif font-bold text-2xl text-foreground"
                    >
                      {stat.number}
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                      className="text-sm text-muted-foreground"
                    >
                      {stat.label}
                    </motion.div>
                  </motion.div>
                )
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              <Button
                size="lg"
                className="hover:scale-105 transition-all duration-300 shadow-lg"
                style={{
                  backgroundColor: "#15803d",
                  color: "#ffffff",
                  border: "none",
                }}
                onMouseEnter={(e) => (e.target.style.backgroundColor = "#166534")}
                onMouseLeave={(e) => (e.target.style.backgroundColor = "#15803d")}
              >
                Learn Our Story
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50, rotateY: -15 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            whileHover={{ scale: 1.02, rotateY: 2 }}
          >
            <Card className="overflow-hidden border-0 shadow-2xl">
              <CardContent className="p-0">
                <motion.img
                  initial={{ scale: 1.2, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 }}
                  src="/images/about/mountain-pool.jpg"
                  alt="Poolscapes India Mountain Pool Project"
                  className="w-full h-96 object-cover"
                />
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="relative p-8 overflow-hidden"
                  style={{ backgroundColor: "#1f2937" }}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl"
                  />
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="absolute bottom-0 left-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl"
                  />

                  {/* Content */}
                  <div className="relative z-10">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.5 }}
                      className="flex items-center gap-3 mb-4"
                    >
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: 32 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="w-1 bg-gradient-to-b from-yellow-500 to-yellow-600 rounded-full"
                      />
                      <h3 className="font-serif font-bold text-2xl tracking-wide" style={{ color: "#ffffff" }}>
                        Our Commitment
                      </h3>
                    </motion.div>

                    <motion.blockquote
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.7 }}
                      className="relative"
                    >
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                        className="absolute -top-2 -left-2 text-6xl text-yellow-500/40 font-serif leading-none"
                      >
                        "
                      </motion.div>
                      <p className="leading-relaxed text-lg font-medium pl-6 italic" style={{ color: "#ffffff" }}>
                        Every pool we create is a testament to our passion for excellence and our commitment to turning
                        your vision into reality.
                      </p>
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 1 }}
                        className="absolute -bottom-4 -right-2 text-6xl text-yellow-500/40 font-serif leading-none rotate-180"
                      >
                        "
                      </motion.div>
                    </motion.blockquote>

                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: 64 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.9 }}
                      className="mt-6 h-0.5 bg-gradient-to-r from-yellow-500 to-transparent"
                    />
                  </div>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
