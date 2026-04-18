'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileCheck,
  Search,
  Users,
  Briefcase,
  GraduationCap,
  ChevronDown,
  Award,
} from 'lucide-react'

const services = [
  {
    icon: FileCheck,
    title: 'NR-1 com Profissionais Reconhecidos pelo MEC',
    description:
      'Realizamos a NR-1 com profissionais reconhecidos pelo MEC. Conformidade legal completa, mapeamento de riscos e proteção à saúde mental dos colaboradores.',
    benefits: [
      'Profissionais certificados pelo MEC',
      'Conformidade legal garantida',
      'Mapeamento completo de riscos psicossociais',
      'Documentação e relatórios completos',
    ],
    highlight: true,
  },
  {
    icon: Search,
    title: 'Diagnóstico de Riscos Psicossociais (DRPS)',
    description:
      'Avaliação dos 13 fatores psicossociais conforme a NR-1 atualizada. Identificamos riscos e desenvolvemos planos de ação personalizados.',
    benefits: [
      'Os 13 fatores psicossociais mapeados',
      'Relatórios detalhados e acionáveis',
      'Recomendações personalizadas',
    ],
    highlight: false,
  },
  {
    icon: Users,
    title: 'Programas Preventivos e Interventivos',
    description:
      'Acompanhamento contínuo das equipes com programas preventivos e interventivos customizados, promovendo saúde mental sustentável e prevenção de burnout.',
    benefits: [
      'Suporte contínuo às equipes',
      'Prevenção de burnout e crises',
      'Programas interventivos estruturados',
      'Evolução mensurável',
    ],
    highlight: false,
  },
  {
    icon: Briefcase,
    title: 'Consultoria em Saúde Mental Corporativa',
    description:
      'Assessoria estratégica para políticas e práticas que promovam a saúde mental como pilar da cultura organizacional.',
    benefits: ['Visão estratégica', 'Políticas efetivas', 'Cultura saudável'],
    highlight: false,
  },
  {
    icon: GraduationCap,
    title: 'Treinamentos e Capacitação',
    description:
      'Treinamentos para líderes e equipes sobre saúde mental, comunicação não-violenta e gestão de conflitos.',
    benefits: [
      'Liderança consciente',
      'Equipes capacitadas',
      'Multiplicadores internos',
    ],
    highlight: false,
  },
]

const psychosocialRisks = [
  'Assédio de qualquer natureza (moral ou sexual)',
  'Baixa clareza de papel/função (incerteza sobre o que se deve fazer)',
  'Baixa demanda de trabalho (subcarga ou ociosidade forçada)',
  'Baixa justiça organizacional (percepção de tratamento injusto ou injustiças no ambiente de trabalho)',
  'Baixas recompensas e reconhecimento (salário baixo, falta de feedback positivo ou valorização)',
  'Baixo controle no trabalho (falta de autonomia, incapacidade de decidir sobre o próprio trabalho)',
  'Baixo suporte social (falta de apoio de colegas e gestores)',
  'Conflito de papel/função (demandas conflitantes ou incompatíveis)',
  'Eventos violentos ou traumáticos (exposição a assaltos, agressões físicas ou verbais)',
  'Excesso de demandas (sobrecarga de trabalho, prazos apertados e ritmo intenso)',
  'Insegurança no emprego (medo constante de demissão)',
  'Maus relacionamentos interpessoais (conflitos constantes com superiores ou colegas)',
  'Vínculo precário de trabalho (contratos temporários incertos, terceirização inadequada)',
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

export function ServicesSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

  return (
    <section id="servicos" className="py-24 bg-muted/50">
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
            Soluções Completas para Saúde Mental
          </motion.h2>

          <motion.p
            className="mt-6 text-muted-foreground leading-relaxed text-lg"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            viewport={{ once: true }}
          >
            NR-1 realizada por profissionais reconhecidos pelo MEC. DRPS com os 13 fatores psicossociais e programas preventivos e interventivos personalizados.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className={`p-6 rounded-2xl bg-card border hover:shadow-lg transition-all duration-300 ${
                service.highlight
                  ? 'border-[#e87fa0]/50 bg-gradient-to-br from-[#e87fa0]/5 to-transparent shadow-md'
                  : 'border-border hover:border-primary/30'
              }`}
              variants={itemVariants}
              whileHover={{
                y: -2,
                transition: { duration: 0.2 },
              }}
            >
              {service.highlight && (
                <div className="flex items-center gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 bg-[#e87fa0] text-white text-xs font-bold px-3 py-1 rounded-full">
                    <Award className="h-3 w-3" />
                    Profissionais MEC
                  </span>
                </div>
              )}
              <motion.div
                className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors"
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.2 }}
              >
                <service.icon className="h-7 w-7 text-primary" />
              </motion.div>

              <h3 className="font-semibold text-foreground text-lg mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {service.description}
              </p>

              <motion.button
                onClick={() =>
                  setExpandedIndex(expandedIndex === index ? null : index)
                }
                className="flex items-center gap-2 text-primary text-sm font-medium hover:text-primary/80 transition-colors"
                whileHover={{ x: 2 }}
                transition={{ duration: 0.2 }}
              >
                <span>Ver benefícios</span>
                <motion.div
                  animate={{ rotate: expandedIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="h-4 w-4" />
                </motion.div>
              </motion.button>

              <AnimatePresence>
                {expandedIndex === index && (
                  <motion.div
                    className="mt-4 pt-4 border-t border-border"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ul className="space-y-2">
                      {service.benefits.map((benefit, benefitIndex) => (
                        <motion.li
                          key={benefitIndex}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: benefitIndex * 0.05 }}
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {benefit}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* Os 13 DRPs conforme NR-1 */}
        <motion.div
          className="mt-20 p-8 rounded-3xl bg-[#0C6B4F]/5 border-2 border-[#0C6B4F]/20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col items-center mb-8">
            <div className="inline-flex items-center gap-2 bg-[#0C6B4F] text-white px-5 py-2 rounded-full text-sm font-bold mb-4">
              <Award className="h-4 w-4" />
              NR-1 Atualizada
            </div>
            <motion.h3
              className="text-2xl sm:text-3xl font-bold text-foreground mb-4 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              viewport={{ once: true }}
            >
              Os 13 Riscos Psicossociais que Avaliamos
            </motion.h3>

            <motion.p
              className="text-center text-muted-foreground max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              viewport={{ once: true }}
            >
              Realizamos o DRPS conforme a NR-1 atualizada, avaliando todos os 13 fatores psicossociais que afetam a saúde mental no ambiente de trabalho.
            </motion.p>
          </div>

          <motion.div
            className="grid md:grid-cols-2 gap-3"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {psychosocialRisks.map((risk, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-3 p-4 rounded-xl bg-[#FAF7F2] border border-[#0C6B4F]/10 hover:border-[#0C6B4F]/30 hover:shadow-sm transition-all"
                variants={itemVariants}
              >
                <div className="flex-shrink-0 w-7 h-7 rounded-full bg-[#0C6B4F] text-white text-xs font-bold flex items-center justify-center">
                  {index + 1}
                </div>
                <p className="text-sm text-foreground leading-relaxed">{risk}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
