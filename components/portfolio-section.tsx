"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, ArrowRight } from "lucide-react"

const portfolioItems = [
  {
    id: 1,
    title: "Luxury Resort Pool Complex",
    category: "Resort",
    image: "/images/portfolio/resort-pool.jpg",
    description:
      "A stunning resort-style pool featuring premium blue mosaic tiles, tropical landscaping, and modern architectural elements with seamless integration to the hotel complex.",
  },
  {
    id: 2,
    title: "Mountain View Infinity Pool",
    category: "Residential",
    image: "/images/portfolio/infinity-mountain-view.jpg",
    description:
      "Breathtaking infinity pool installation with panoramic mountain views, featuring crystal-clear water and premium glass mosaic tiles for the ultimate luxury experience.",
  },
  {
    id: 3,
    title: "Hillside Infinity Retreat",
    category: "Residential",
    image: "/images/portfolio/hillside-infinity.jpg",
    description:
      "Serene infinity pool overlooking lush tropical mountains, designed with natural stone coping and wooden deck furniture for a perfect harmony with nature.",
  },
  {
    id: 4,
    title: "Curved Night Pool Paradise",
    category: "Resort",
    image: "/images/portfolio/curved-night-pool.jpg",
    description:
      "Elegantly curved pool with sophisticated underwater lighting, featuring premium mosaic tiles and modern pavilion structures creating a magical nighttime ambiance.",
  },
  {
    id: 5,
    title: "Modern Residential Oasis",
    category: "Residential",
    image: "/images/portfolio/residential-backyard.jpg",
    description:
      "Contemporary backyard pool with clean geometric lines, artificial grass landscaping, and stylish outdoor furniture creating the perfect family entertainment space.",
  },
  {
    id: 6,
    title: "Indoor Luxury Pool",
    category: "Commercial",
    image: "/images/portfolio/indoor-luxury.jpg",
    description:
      "Sophisticated indoor pool featuring premium lighting design, decorative wall art, and high-end finishes creating an exclusive spa-like atmosphere.",
  },
  {
    id: 7,
    title: "Rectangular Family Pool",
    category: "Residential",
    image: "/images/portfolio/rectangular-residential.jpg",
    description:
      "Classic rectangular pool design with professional landscaping, paved walkways, and lush greenery creating a perfect balance of functionality and beauty.",
  },
  {
    id: 8,
    title: "Artistic Stepped Pool",
    category: "Residential",
    image: "/images/portfolio/stepped-artistic.jpg",
    description:
      "Creative pool design featuring stepped entry area, vibrant underwater murals, and premium mosaic tile work showcasing our artistic construction capabilities.",
  },
  {
    id: 9,
    title: "Mountain Reflection Pool",
    category: "Residential",
    image: "/images/portfolio/mountain-reflection.jpg",
    description:
      "Minimalist infinity pool design perfectly reflecting the surrounding mountains and sky, creating a seamless connection between architecture and natural landscape.",
  },
  {
    id: 10,
    title: "Elevated Contemporary Pool",
    category: "Commercial",
    image: "/images/portfolio/elevated-contemporary.jpg",
    description:
      "Modern elevated pool featuring glass mosaic tiles, contemporary landscaping, and premium water features with stunning architectural integration.",
  },
]

const categories = ["All", "Residential", "Commercial", "Resort"]

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [hoveredItem, setHoveredItem] = useState<number | null>(null)

  const filteredItems =
    activeCategory === "All" ? portfolioItems : portfolioItems.filter((item) => item.category === activeCategory)

  const handleProjectInquiry = (projectTitle: string) => {
    const message = `Hi! I'm interested in learning more details about your "${projectTitle}" project. Can you provide more information about similar pool installations?`
    const whatsappUrl = `https://wa.me/919895706799?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section id="portfolio" className="py-16 md:py-20 lg:py-20 bg-muted/30 overflow-hidden">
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
            Recent{" "}
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-primary"
            >
              Works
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
            Discover our portfolio of stunning pool installations across residential, commercial, and resort projects
          </motion.p>
        </motion.div>
        

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 md:gap-4 lg:gap-4 mb-10 md:mb-12 lg:mb-12"
        >
          {categories.map((category, index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant={activeCategory === category ? "default" : "outline"}
                onClick={() => setActiveCategory(category)}
                size="sm"
                className={`transition-all duration-300 text-sm md:text-base lg:text-base px-4 md:px-6 lg:px-6 py-2 md:py-2.5 lg:py-2.5 ${
                  activeCategory === category
                    ? "gradient-primary text-white"
                    : "hover:border-primary hover:text-primary"
                }`}
              >
                {category}
              </Button>
            </motion.div>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7 lg:gap-8"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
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
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
                onClick={() => handleProjectInquiry(item.title)}
              >
                <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer h-full">
                  <div className="relative overflow-hidden">
                    <motion.img
                      initial={{ scale: 1.2, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: index * 0.1 + 0.2 }}
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-56 md:h-60 lg:h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredItem === item.id ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 bg-black/60"
                    >
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{
                            scale: hoveredItem === item.id ? 1 : 0,
                          }}
                          transition={{ duration: 0.4 }}
                        >
                          <Button
                            size="sm"
                            className="gradient-primary text-white text-xs md:text-sm lg:text-sm px-3 md:px-4 lg:px-4"
                          >
                            <ExternalLink className="h-3 w-3 md:h-4 md:w-4 lg:h-4 lg:w-4 mr-1.5 md:mr-2 lg:mr-2" />
                            Ask About This Project
                          </Button>
                        </motion.div>
                      </div>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                    >
                      <Badge className="absolute top-3 md:top-4 lg:top-4 left-3 md:left-4 lg:left-4 gradient-secondary text-foreground text-xs md:text-sm lg:text-sm">
                        {item.category}
                      </Badge>
                    </motion.div>
                  </div>

                  <CardContent className="p-4 md:p-5 lg:p-6">
                    <motion.h3
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
                      className="font-serif font-bold text-lg md:text-xl lg:text-xl mb-2 text-foreground"
                    >
                      {item.title}
                    </motion.h3>
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 + 0.5 }}
                      className="text-muted-foreground leading-relaxed text-sm md:text-sm lg:text-base"
                    >
                      {item.description}
                    </motion.p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-10 md:mt-12 lg:mt-12"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              size="lg"
              className="gradient-primary text-white hover:scale-105 transition-transform duration-300 px-6 md:px-8 lg:px-8 py-3 md:py-3.5 lg:py-3.5 text-sm md:text-base lg:text-base"
              onClick={() => handleProjectInquiry("your complete portfolio and available services")}
            >
              View Complete Portfolio
              <motion.div animate={{ x: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}>
                <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5 lg:h-5 lg:w-5" />
              </motion.div>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
