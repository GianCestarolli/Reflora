'use client'

import { motion } from 'framer-motion'
import aboutMeImg from '@/assets/about-me.jpg'
import { Award, BookOpen, Heart, Sparkles } from 'lucide-react'

const highlights = [
  {
    icon: Award,
    text: 'Psicóloga especialista em saúde mental corporativa',
  },
  {
    icon: BookOpen,
    text: 'Formação em Psicologia Organizacional e do Trabalho',
  },
  {
    icon: Heart,
    text: 'Certificação em Mindfulness e Inteligência Emocional',
  },
  {
    icon: Sparkles,
    text: 'Experiência com empresas de diversos segmentos',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: 'easeOut',
    },
  },
}

export function AboutMeSection() {
  return (
    <section id="quem-sou-eu" className="py-24 bg-[#0C6B4F]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {/* Image */}
          <motion.div
            className="relative"
            variants={itemVariants}
          >
            <motion.div
              className="relative rounded-3xl overflow-hidden aspect-[3/4] max-w-md mx-auto lg:mx-0"
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={aboutMeImg}
                alt="Psicóloga responsável pela Reflora"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Decorative elements - simplified */}
            <motion.div
              className="absolute -top-6 -left-6 w-24 h-24 bg-[#e87fa0]/20 rounded-full blur-2xl"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#9066a7]/20 rounded-full blur-2xl"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>

          {/* Content */}
          <motion.div
            className="text-[#f5e6d3]"
            variants={containerVariants}
          >
            <motion.h2
              className="mt-4 font-serif text-3xl sm:text-4xl font-bold leading-tight text-balance"
              variants={itemVariants}
            >
              Dedicada a transformar ambientes de trabalho
            </motion.h2>

            <motion.div
              className="mt-8 space-y-6 text-[#f5e6d3]/80 leading-relaxed"
              variants={containerVariants}
            >
              <motion.p variants={itemVariants}>
                Sou psicóloga com especialização em saúde mental corporativa e paixão por criar ambientes de trabalho
                mais humanos e saudáveis. Minha trajetória profissional sempre foi guiada pela crença de que o
                bem-estar emocional é fundamental para a realização pessoal e profissional.
              </motion.p>

              <motion.p variants={itemVariants}>
                Ao longo dos anos, tive o privilégio de trabalhar com empresas de diversos segmentos, ajudando-as
                a desenvolver culturas organizacionais que valorizam a saúde mental como pilar estratégico.
                Cada projeto é uma oportunidade de gerar impacto positivo na vida de pessoas e organizações.
              </motion.p>

              <motion.p variants={itemVariants}>
                Minha abordagem combina rigor científico com sensibilidade humana, garantindo intervenções efetivas
                e respeitosas. Acredito que empresas prósperas são aquelas que cuidam genuinamente de suas pessoas.
              </motion.p>
            </motion.div>

            {/* Highlights */}
            <motion.div
              className="mt-10 grid sm:grid-cols-2 gap-4"
              variants={containerVariants}
            >
              {highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3"
                  variants={itemVariants}
                  whileHover={{
                    x: 4,
                    transition: { duration: 0.2 },
                  }}
                >
                  <motion.div
                    className="w-10 h-10 rounded-xl bg-[#f5e6d3]/10 flex items-center justify-center flex-shrink-0"
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.2 }}
                  >
                    <highlight.icon className="h-5 w-5 text-[#e87fa0]" />
                  </motion.div>
                  <span className="text-sm text-[#f5e6d3]/80">
                    {highlight.text}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
