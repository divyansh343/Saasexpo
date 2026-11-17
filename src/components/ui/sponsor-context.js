'use client'
import React, { createContext, useContext, useState } from 'react'
import SponsorModal from './sponsor-modal'

const SponsorModalContext = createContext({
  isOpen: false,
  openSponsorModal: () => {},
  closeSponsorModal: () => {},
})

export function SponsorProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)

  const openSponsorModal = () => setIsOpen(true)
  const closeSponsorModal = () => setIsOpen(false)

  return (
    <SponsorModalContext.Provider value={{ isOpen, openSponsorModal, closeSponsorModal }}>
      {children}
      <SponsorModal isOpen={isOpen} onClose={closeSponsorModal} />
    </SponsorModalContext.Provider>
  )
}

export function useSponsorModal() {
  const context = useContext(SponsorModalContext)
  if (!context) {
    return {
      isOpen: false,
      openSponsorModal: () => {},
      closeSponsorModal: () => {},
    }
  }
  return context
}
