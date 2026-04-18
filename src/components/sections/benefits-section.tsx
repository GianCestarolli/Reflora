'use client'

import { motion } from 'framer-motion'
import {
  TrendingDown,
  Sun,
  TrendingUp,
  HeartHandshake,
  Target,
  Leaf,
} from 'lucide-react'

const benefits = [
  {
    icon: TrendingDown,
    title: 'Redução do Absenteísmo',
    description:
      'Diminuição significativa das faltas relacionadas a problemas de saúde mental, gerando economia e continuidade operacional.',
    stat: 'até 40%',
    statLabel: 'menos faltas',
  },
  {
    icon: Sun,
    title: 'Melhoria do Clima Organizacional',
    description:
      'Ambiente de trabalho mais positivo, colaborativo e motivador, onde as pessoas querem estar e contribuir.',
    stat: '+65%',
    statLabel: 'satisfação',
  },
  {
    icon: TrendingUp,
    title: 'Aumento da Produtividade',
    description:
      'Colaboradores mentalmente saudáveis são mais focados, criativos e eficientes em suas atividades.',
    stat: '+30%',
    statLabel: 'performance',
  },
  {
    icon: HeartHandshake,
    title: 'Redução do Estresse e Burnout',
    description:
      'Prevenção e tratamento do esgotamento profissional através de práticas e suporte contínuo.',
    stat: '-50%',
    statLabel: 'casos de burnout',
  },
  {
    icon: Target,
    title: 'Maior Engajamento da Equipe',
    description:
      'Colaboradores mais conectados com os objetivos da empresa e comprometidos com resultados.',
    stat: '+45%',
    statLabel: 'engajamento',
  },
  {
    icon: Leaf,
    title: 'Cultura Organizacional Saudável',
    description:
      'Transformação duradoura que atrai talentos e posiciona a empresa como referência em cuidado com pessoas.',
    stat: '3x',
    statLabel: 'retenção de talentos',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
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

export function BenefitsSection() {
  return (
    <section id="beneficios" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="mt-4 font-serif text-3xl sm:text-4xl font-bold text-foreground leading-tight text-balance"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            viewport={{ once: true }}
          >
            Por que investir em saúde mental corporativa?
          </motion.h2>

          <motion.p
            className="mt-6 text-muted-foreground leading-relaxed text-lg"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Empresas que investem na saúde mental dos colaboradores colhem resultados mensuráveis em
            produtividade, engajamento e retenção de talentos.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              className="p-8 rounded-3xl bg-gradient-to-br from-primary/5 to-transparent border border-border hover:border-primary/30 transition-all duration-300"
              variants={itemVariants}
              whileHover={{
                y: -4,
                transition: { duration: 0.2 },
              }}
            >
              <div className="flex items-start justify-between mb-6">
                <motion.div
                  className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center"
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.2 }}
                >
                  <benefit.icon className="h-7 w-7 text-primary" />
                </motion.div>

                <motion.div
                  className="text-right"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <span className="text-3xl font-bold text-primary block">
                    {benefit.stat}
                  </span>
                  <p className="text-xs text-muted-foreground">
                    {benefit.statLabel}
                  </p>
                </motion.div>
              </div>

              <h3 className="font-semibold text-foreground text-lg mb-3">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary/10 text-primary font-medium"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.2 }}
          >
            <span>Descubra como esses benefícios podem transformar sua empresa</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
