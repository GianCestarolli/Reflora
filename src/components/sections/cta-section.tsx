'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function CTASection() {
  return (
    <section className="py-24 bg-[#0C6B4F] relative overflow-hidden">
      {/* Simplified decorative elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 right-0 w-80 h-80 bg-[#e87fa0]/15 rounded-full blur-3xl"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 left-0 w-64 h-64 bg-[#9066a7]/15 rounded-full blur-3xl"
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <motion.div
        className="relative z-10 mx-auto max-w-4xl px-6 lg:px-8 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <motion.h2
          className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f5e6d3] leading-tight text-balance"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
        >
          Pronto para transformar a saúde mental da sua empresa?
        </motion.h2>

        <motion.p
          className="mt-6 text-lg text-[#f5e6d3]/80 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          viewport={{ once: true }}
        >
          Agende uma conversa inicial gratuita e descubra como a Reflora pode ajudar sua empresa a criar um ambiente
          de trabalho mais saudável e produtivo.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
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
              Agende uma conversa gratuita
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
                window.open('https://wa.me/5511999999999', '_blank')
              }}
            >
              Fale pelo WhatsApp
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
