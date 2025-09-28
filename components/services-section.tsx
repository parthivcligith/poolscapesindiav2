"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Palette, Filter, Home, Wrench, RefreshCw } from "lucide-react"

const services = [
  {
    icon: Home,
    title: "Custom Pool Design",
    description:
      "We create bespoke swimming pool designs that are tailored to your space, style, and functional needs. Whether it's a residential pool or a large-scale commercial project, our designs blend beauty with precision engineering.",
  },
  {
    icon: Wrench,
    title: "Swimming Pool Construction",
    description:
      "Our expert team ensures flawless execution of your pool build, using high-grade materials and the latest construction techniques to deliver pools that are durable, safe, and visually stunning.",
  },
  {
    icon: Home,
    title: "Readymade Pools",
    description:
      "For faster installations, we offer a range of high-quality readymade swimming pools that are pre-engineered for quick setup, ensuring minimal disruption with maximum results.",
    highlight: true,
  },
  {
    icon: Palette,
    title: "Pool Tiles & Finishes",
    description:
      "We supply premium pool tiles and liners in various styles and finishes to enhance the look and longevity of your pool. Our materials are built to withstand wear while adding a touch of elegance.",
  },
  {
    icon: Filter,
    title: "Pool Filtration & Equipment",
    description:
      "We provide advanced pool filters and equipment to keep your pool water clean, safe, and crystal clear. Our systems are designed for efficiency, ease of use, and long-term reliability.",
  },
  {
    icon: RefreshCw,
    title: "Pool Renovation & Maintenance",
    description:
      "Extend the life of your pool with our renovation and maintenance services. From resurfacing and leak repairs to regular upkeep, we ensure your pool remains in perfect condition all year round.",
  },
]

const products = [
  {
    title: "Premium Glass Mosaic Tiles",
    description:
      "Extensive collection of glass mosaic tiles in various colors, patterns, and finishes for stunning pool aesthetics.",
    image: "/images/products/glass-tiles.jpg",
  },
  {
    title: "High-Quality Pool Liners",
    description:
      "Durable vinyl pool liners available in multiple patterns and designs for long-lasting pool protection.",
    image: "/images/products/pool-liners.jpg",
  },
  {
    title: "Advanced Filtration Systems",
    description:
      "Complete pool filtration setups with sand filters, pumps, and control systems for crystal clear water.",
    image: "/images/products/pool-filters.jpg",
  },
  {
    title: "Readymade Pool Structures",
    description: "Pre-fabricated fiberglass pool shells ready for quick installation with professional finish.",
    image: "/images/products/readymade-pools.jpg",
  },
]

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-20 lg:py-20 bg-background overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        {/* Section Header */}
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
            What{" "}
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-primary"
            >
              We Do
            </motion.span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-1 bg-gradient-to-r from-[#c9b954] to-[#d4af37] mx-auto mb-4 md:mb-5 lg:mb-6"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-lg md:text-xl lg:text-xl text-muted-foreground max-w-2xl md:max-w-3xl lg:max-w-3xl mx-auto leading-relaxed"
          >
            We provide complete solutions to design, build, and maintain stunning swimming pools.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 md:mb-14 lg:mb-16">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <motion.div
                key={service.title}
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
                  transition: { duration: 0.3 },
                }}
              >
                <Card
                  className={`group hover:shadow-xl transition-all duration-500 border-0 shadow-lg overflow-hidden h-full ${
                    service.highlight ? "ring-2 ring-primary/20 bg-primary/5" : ""
                  }`}
                >
                  <CardHeader className="text-center pb-3 md:pb-4 lg:pb-4">
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`mx-auto mb-3 md:mb-4 lg:mb-4 p-3 md:p-4 lg:p-4 rounded-full w-14 h-14 md:w-16 md:h-16 lg:w-16 lg:h-16 flex items-center justify-center transition-transform duration-300 ${
                        service.highlight ? "gradient-primary" : "bg-primary/10"
                      }`}
                    >
                      <IconComponent
                        className={`h-7 w-7 md:h-8 md:w-8 lg:h-8 lg:w-8 ${service.highlight ? "text-white" : "text-primary"}`}
                      />
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
                    >
                      <CardTitle className="font-serif font-bold text-base md:text-lg lg:text-lg text-foreground leading-tight">
                        {service.title}
                      </CardTitle>
                      {service.highlight && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: index * 0.1 + 0.6 }}
                          className="inline-block px-2.5 md:px-3 lg:px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full mt-2"
                        >
                          OUR SPECIALTY
                        </motion.div>
                      )}
                    </motion.div>
                  </CardHeader>
                  <CardContent className="text-center px-4 md:px-6 lg:px-6">
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 + 0.5 }}
                      className="text-muted-foreground leading-relaxed text-sm md:text-sm lg:text-sm"
                    >
                      {service.description}
                    </motion.p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Products Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-10 md:mb-12 lg:mb-12"
        >
          <motion.h3
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-serif font-bold text-2xl md:text-3xl lg:text-4xl mb-3 md:mb-4 lg:mb-4 text-foreground"
          >
            Our{" "}
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-primary"
            >
              Products
            </motion.span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-base md:text-lg lg:text-lg text-muted-foreground max-w-xl md:max-w-2xl lg:max-w-2xl mx-auto"
          >
            Premium quality pool products and materials from our extensive inventory
          </motion.p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 lg:gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              whileHover={{
                y: -10,
                scale: 1.05,
                transition: { duration: 0.3 },
              }}
            >
              <Card className="group hover:shadow-xl transition-all duration-500 border-0 shadow-lg overflow-hidden h-full">
                <motion.div
                  className="aspect-video overflow-hidden"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.img
                    initial={{ scale: 1.2, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.1 + 0.2 }}
                    src={product.image || "/placeholder.svg"}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </motion.div>
                <CardContent className="p-4 md:p-5 lg:p-6">
                  <motion.h4
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                    className="font-serif font-bold text-base md:text-lg lg:text-lg text-foreground mb-2 leading-tight"
                  >
                    {product.title}
                  </motion.h4>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
                    className="text-muted-foreground text-sm leading-relaxed"
                  >
                    {product.description}
                  </motion.p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
