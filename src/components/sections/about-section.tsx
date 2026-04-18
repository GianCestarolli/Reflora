'use client'

import { motion } from 'framer-motion'
import { Heart, Shield, Users, Sparkles } from 'lucide-react'
import logoImg from '@/assets/logo.png'

const values = [
  {
    icon: Heart,
    title: 'Cuidado Humanizado',
    description:
      'Abordagem centrada nas pessoas, respeitando a individualidade de cada organização.',
  },
  {
    icon: Shield,
    title: 'Segurança Psicológica',
    description:
      'Criamos ambientes onde colaboradores se sentem seguros para expressar ideias e emoções.',
  },
  {
    icon: Users,
    title: 'Metodologia Científica',
    description:
      'Intervenções baseadas em evidências e melhores práticas da psicologia organizacional.',
  },
  {
    icon: Sparkles,
    title: 'Resultados Sustentáveis',
    description:
      'Transformações duradouras que impactam positivamente toda a cultura organizacional.',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
}

export function AboutSection() {
  return (
    <section id="sobre" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          className="flex justify-center mb-12"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          <motion.img
            src={logoImg}
            alt="Reflora"
            className="h-20 sm:h-28 w-auto opacity-100 hover:opacity-90 transition-opacity duration-300"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          />
        </motion.div>

        <motion.div
          className="grid lg:grid-cols-2 gap-16 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          <motion.div variants={itemVariants}>
            <motion.h2
              className="mt-4 font-serif text-3xl sm:text-4xl font-bold text-foreground leading-tight text-balance"
              variants={itemVariants}
            >
              Nossos Serviços e Benefícios
            </motion.h2>

            <motion.p
              className="mt-6 text-muted-foreground leading-relaxed text-lg"
              variants={itemVariants}
            >
              A Reflora oferece soluções completas em saúde mental corporativa: NR-1, DRPS e programas preventivos, com foco em resultados mensuráveis.
            </motion.p>

            <motion.p
              className="mt-4 text-muted-foreground leading-relaxed text-lg"
              variants={itemVariants}
            >
              Realizamos a NR-1 com profissionais reconhecidos pelo MEC, garantindo conformidade legal e proteção à saúde mental dos colaboradores.
            </motion.p>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 gap-6"
            variants={containerVariants}
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="p-6 rounded-2xl bg-card border border-border hover:shadow-lg transition-shadow duration-300"
                variants={itemVariants}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.2 },
                }}
              >
                <motion.div
                  className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.2 }}
                >
                  <value.icon className="h-6 w-6 text-primary" />
                </motion.div>

                <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
