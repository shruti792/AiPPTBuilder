'use client'

import usePromptStore from "@/src/store/usePromptStore"
import { motion, AnimatePresence } from "framer-motion"
import { useRouter } from "next/navigation"
import React from "react"
import CreatePage from '../CreatePage/CreatePage'
import router from "next/router"
import CreateAI from "./GenerateAI/CreativeAI"
import ScratchPage from "./Scratch/ScratchPage"

type Props = {}

const RenderPage = (props: Props) => {
  const router = useRouter()
  const { page, setPage } = usePromptStore()

  const handleBack = () =>{
    setPage('create')
  }

  const handleSelectionOption = (option: string) => {
    if (option === 'template') {
      router.push('/template')
    } else if (option === 'create-scratch') {
      setPage('create-scratch')
    } else {
      setPage('creative-ai')
    }
  }

  const renderStep = () => {
    switch (page) {
      case 'create':
        return <CreatePage onSelectOption={handleSelectionOption} />
        case'creative-ai':
          return<CreateAI onBack={handleBack}/>
        case 'create-scratch':
        return <ScratchPage onBack={handleBack}/>
      default:
        return null
    }
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={page}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
      >
        {renderStep()}
      </motion.div>
    </AnimatePresence>
  )
}

export default RenderPage
