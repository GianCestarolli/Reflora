'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Award, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import logoImg from '@/assets/logo.png'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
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
      ease: 'easeOut' as const,
    },
  },
}

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center bg-[#0C6B4F] overflow-hidden pt-24"
    >
      {/* Decorative elements - simplified */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-64 h-64 bg-[#e87fa0]/15 rounded-full blur-3xl"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-[#9066a7]/15 rounded-full blur-3xl"
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <motion.div
        className="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:px-8 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="mx-auto max-w-4xl">
          {/* Logo grande no início */}
          <motion.div
            className="flex justify-center mb-10"
            variants={itemVariants}
          >
            <motion.img
              src={logoImg}
              alt="Reflora"
              className="h-36 sm:h-48 lg:h-56 w-auto opacity-100 hover:opacity-90 transition-opacity duration-300"
              whileHover={{ scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            />
          </motion.div>

          {/* Badge NR-1 em destaque */}
          <motion.div
            className="flex justify-center mb-6"
            variants={itemVariants}
          >
            <div className="inline-flex items-center gap-2 bg-[#e87fa0] text-white px-5 py-2 rounded-full text-sm font-bold shadow-lg">
              <Award className="h-4 w-4" />
              NR-1 — Realizada por Profissionais Reconhecidos pelo MEC
            </div>
          </motion.div>

          <motion.h1
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#f5e6d3] leading-tight text-balance"
            variants={itemVariants}
          >
            Saúde Mental Corporativa com Conformidade Legal
          </motion.h1>

          <motion.p
            className="mt-6 text-lg sm:text-xl text-[#f5e6d3]/80 leading-relaxed max-w-2xl mx-auto"
            variants={itemVariants}
          >
            Realizamos a <strong className="text-[#f5e6d3]">NR-1</strong> com profissionais reconhecidos pelo MEC. Diagnóstico de Riscos Psicossociais (DRPS) completo, conforme os 13 fatores da NR-1 atualizada.
          </motion.p>

          {/* Destaques NR-1 */}
          <motion.div
            className="mt-8 flex flex-wrap justify-center gap-3"
            variants={itemVariants}
          >
            {[
              'Profissionais certificados pelo MEC',
              'DRPS com os 13 fatores psicossociais',
              'Conformidade total com a NR-1',
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 bg-[#f5e6d3]/10 border border-[#f5e6d3]/20 text-[#f5e6d3]/90 px-4 py-2 rounded-full text-sm">
                <CheckCircle className="h-4 w-4 text-[#e87fa0] flex-shrink-0" />
                {item}
              </div>
            ))}
          </motion.div>

          <motion.div
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
            variants={itemVariants}
          >
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                className="bg-[#e87fa0] text-white hover:bg-[#d66f90] px-8 py-6 text-lg rounded-full transition-all duration-300"
                onClick={() => {
                  const contactSection = document.getElementById('contato')
                  contactSection?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                Agende uma conversa
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant="outline"
                className="border-[#f5e6d3]/30 text-[#f5e6d3] hover:bg-[#f5e6d3]/10 px-8 py-6 text-lg rounded-full bg-transparent transition-all duration-300"
                onClick={() => {
                  const servicesSection = document.getElementById('servicos')
                  servicesSection?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                Conheça nossos serviços
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Trust indicators - simplified */}
        <motion.div
          className="mt-20 pt-12 border-t border-[#f5e6d3]/20"
          variants={itemVariants}
        >
          <p className="text-[#f5e6d3]/60 text-sm mb-6">
            Metodologia baseada em evidências científicas e conformidade com a NR-1
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 text-[#f5e6d3]/80">
            {[
              { label: 'NR-1', desc: 'Conformidade' },
              { label: '13', desc: 'Fatores DRPS' },
              { label: 'MEC', desc: 'Profissionais' },
              { label: '100%', desc: 'Personalizado' },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center"
                whileHover={{ scale: 1.05 }}
              >
                <span className="text-3xl font-bold text-[#f5e6d3]">
                  {item.label}
                </span>
                <span className="text-sm">{item.desc}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator - simplified */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-[#f5e6d3]/30 flex items-start justify-center p-2">
          <motion.div
            className="w-1 h-2 bg-[#f5e6d3]/50 rounded-full"
            animate={{ y: [0, 3, 0] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  )
}
