'use client'

import { motion } from 'framer-motion'
import { AlertTriangle, TrendingUp, Building2 } from 'lucide-react'

const stats = [
  {
    value: 'R$ 78 bi',
    label: 'Perdidos anualmente por empresas brasileiras com problemas de saúde mental',
  },
  {
    value: '30%',
    label: 'Dos afastamentos no Brasil são causados por transtornos mentais',
  },
  {
    value: '12x',
    label: 'Retorno sobre investimento em programas de saúde mental',
  },
]

const keyPoints = [
  {
    icon: AlertTriangle,
    color: '#e87fa0',
    title: 'Conformidade com a NR-1',
    description:
      'Empresas que utilizam PGR (Programa de Gerenciamento de Riscos) precisam realizar o DRPS para identificar e gerenciar riscos psicossociais.',
  },
  {
    icon: TrendingUp,
    color: 'var(--primary)',
    title: 'ROI Comprovado',
    description:
      'Programas de saúde mental bem estruturados demonstram retorno financeiro consistente e melhoria na produtividade.',
  },
  {
    icon: Building2,
    color: '#9066a7',
    title: 'Employer Branding',
    description:
      'Empresas que cuidam da saúde mental atraem e retêm os melhores talentos do mercado.',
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

export function WhyMentalHealthSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          className="grid lg:grid-cols-2 gap-16 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {/* Content */}
          <motion.div variants={itemVariants}>
            <motion.h2
              className="mt-4 font-serif text-3xl sm:text-4xl font-bold text-foreground leading-tight text-balance"
              variants={itemVariants}
            >
              Quem precisa do DRPS?
            </motion.h2>

            <motion.div
              className="mt-8 space-y-6 text-muted-foreground leading-relaxed"
              variants={containerVariants}
            >
              <motion.p className="text-lg font-semibold text-foreground" variants={itemVariants}>
                Empresas que utilizam PGR (Programa de Gerenciamento de Riscos)
              </motion.p>

              <motion.p className="text-lg" variants={itemVariants}>
                O Diagnóstico de Riscos Psicossociais (DRPS) é obrigatório para todas as organizações que implementam um PGR conforme a NR-1. Este diagnóstico identifica os 13 fatores psicossociais que afetam a saúde mental no ambiente de trabalho.
              </motion.p>

              <motion.p variants={itemVariants}>
                Realizamos o DRPS de forma completa e objetiva, mapeando todos os riscos psicossociais presentes na sua empresa. Com base nesse diagnóstico, desenvolvemos planos de ação personalizados para mitigar os riscos identificados.
              </motion.p>

              <motion.p variants={itemVariants}>
                A boa notícia é que investir em saúde mental gera resultados mensuráveis. Estudos mostram que cada real investido em programas de bem-estar mental retorna até 12 vezes em produtividade e redução de custos.
              </motion.p>
            </motion.div>

            {/* Key points */}
            <motion.div
              className="mt-10 space-y-4"
              variants={containerVariants}
            >
              {keyPoints.map((point, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border hover:shadow-lg transition-all duration-300"
                  variants={itemVariants}
                  whileHover={{
                    x: 4,
                    transition: { duration: 0.2 },
                  }}
                >
                  <motion.div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor:
                        point.color === 'var(--primary)'
                          ? 'rgba(var(--primary-rgb), 0.1)'
                          : `${point.color}10`,
                    }}
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.2 }}
                  >
                    <point.icon
                      className="h-5 w-5"
                      style={{ color: point.color }}
                    />
                  </motion.div>

                  <div>
                    <h4 className="font-semibold text-foreground">
                      {point.title}
                    </h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      {point.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="space-y-6"
            variants={containerVariants}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="p-8 rounded-3xl bg-card border border-border hover:shadow-lg transition-shadow duration-300"
                variants={itemVariants}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.2 },
                }}
              >
                <motion.span
                  className="text-4xl sm:text-5xl font-bold text-primary block"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  viewport={{ once: true }}
                >
                  {stat.value}
                </motion.span>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
