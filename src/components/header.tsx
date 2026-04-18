'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import logoImg from '@/assets/logo.png'

const navigation = [
  { name: 'Sobre', href: '#sobre' },
  { name: 'Serviços', href: '#servicos' },
  { name: 'Benefícios', href: '#beneficios' },
  { name: 'Quem Sou Eu', href: '#quem-sou-eu' },
]

const navItemVariants = {
  hidden: { opacity: 0, y: -10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.4,
    },
  }),
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMobileMenuOpen(false)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 bg-[#0C6B4F]"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 py-2 lg:py-3 lg:px-8">
        {/* Logo + Tagline */}
        <motion.div
          className="flex flex-shrink-0 items-center gap-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <a href="#inicio" className="-m-1.5 p-1.5 flex items-center gap-3">
            <span className="sr-only">Reflora</span>
            <motion.img
              src={logoImg}
              alt="Reflora"
              className="h-16 sm:h-20 w-auto opacity-100 hover:opacity-90 transition-opacity duration-300"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            />
            <div className="hidden sm:flex flex-col">
              <span className="text-[#f5e6d3] font-semibold text-sm leading-tight">Reflora</span>
              <span className="text-[#f5e6d3]/70 text-xs leading-tight">Desenvolvimento de Ambientes</span>
            </div>
          </a>
        </motion.div>

        {/* Desktop Navigation */}
        <motion.div
          className="hidden md:flex items-center gap-x-6 lg:gap-x-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.08, delayChildren: 0.2 }}
        >
          {navigation.map((item, i) => (
            <motion.a
              key={item.name}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-xs sm:text-sm font-medium text-[#f5e6d3] hover:text-white transition-colors"
              custom={i}
              variants={navItemVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ y: -2 }}
            >
              {item.name}
            </motion.a>
          ))}

          {/* NR-1 Badge */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            <span className="bg-[#e87fa0]/20 border border-[#e87fa0]/40 text-[#f5e6d3] text-xs font-semibold px-3 py-1 rounded-full">
              NR-1 ✓
            </span>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              className="bg-[#e87fa0] text-white hover:bg-[#d66f90] rounded-full px-4 sm:px-6 py-2 text-xs sm:text-sm transition-all duration-300"
              onClick={() => {
                const contactSection = document.getElementById('contato')
                contactSection?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Fale Conosco
            </Button>
          </motion.div>
        </motion.div>

        {/* Mobile Menu Button */}
        <motion.button
          type="button"
          className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-[#f5e6d3]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="sr-only">Abrir menu</span>
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </motion.button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          className="md:hidden bg-[#0C6B4F] border-t border-[#f5e6d3]/20"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="px-4 py-4 space-y-2">
            {navigation.map((item, i) => (
              <motion.a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-[#f5e6d3] hover:text-white hover:bg-[#f5e6d3]/10 transition-all"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                {item.name}
              </motion.a>
            ))}

            <motion.div
              className="pt-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Button
                className="w-full bg-[#e87fa0] text-white hover:bg-[#d66f90] rounded-full py-2 text-sm transition-all duration-300"
                onClick={() => {
                  setMobileMenuOpen(false)
                  const contactSection = document.getElementById('contato')
                  contactSection?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                Fale Conosco
              </Button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}
