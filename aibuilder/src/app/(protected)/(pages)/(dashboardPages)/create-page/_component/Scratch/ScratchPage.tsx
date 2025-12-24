'use client'
import { useSlideStore } from "@/src/store/useSlidesStore";
import { useRouter } from "next/navigation"
import { motion } from 'framer-motion'
import {v4 as uuidv4} from "uuid"
import { containerVariants, itemVariants } from "@/src/lib/constants";
import { Button } from "@/src/components/ui/button";
import { ChevronLeft, RotateCcw } from "lucide-react";
import useScratchStore from "@/src/store/useStartScratchStore";
import { Select } from "@/src/components/ui/select";
import {
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@radix-ui/react-select";
import CardList from "../Common/CardList";
import { Input } from "@/src/components/ui/input"; 
import React, { useState } from "react"; 
import { OutlineCard } from "@/src/lib/types";
import { title } from "process";
import { toast } from "sonner";
import { createProject } from "@/src/actions/project";

type Props = {
  onBack: () => void
}

const ScratchPage = ({ onBack }: Props) => {
  const router = useRouter()
  const {setProject} = useSlideStore()

  const { outlines, resetOutlines, addOutline, addMultipleOutlines } =
    useScratchStore()

  
  const [editText, setEditText] = useState('')
  const [editingCard, setEditingCard] = useState<string | null>(null)
  const [selectedCard, setSelectedCard] = useState<string | null>(null)

  const handleBack = () => {
    resetOutlines()
    onBack()
  }

  const resetCards = () => {
    setEditText('')
    resetOutlines()
  }

  const handleAddCard = () =>{
    const newCard: OutlineCard ={
         id:uuidv4(),
         title:editText || 'New Section',
         order:outlines.length+1,
    }
     setEditText('')
     addOutline(newCard)
  }

  const handleGenerate = async()=>{
    if(outlines.length === 0){
        toast.error('Error',{
            description:'please add at least one card to generate slides',
        })
        return
    }
    const res = await createProject(outlines?.[0]?.title,outlines)

    if(res.status !== 200){
        toast.error('Error',{
            description:res.error || 'Failed to create project',
        })
        return
    }
       if(res.data){
        setProject(res.data)
        resetOutlines()
        toast.success('Success',{
            description:'Project create successfully!',
        })
        router.push(`/presentation/${res.data.id}/select-theme`)
       }else{
        toast.error('Error',{
            description:'Failed to create project.',
        })
    }
  }

  return (
    <motion.div
      className="space-y-6 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <Button
        onClick={handleBack}
        variant="outline"
        className="mb-4"
      >
        <ChevronLeft className="mr-2 h-4 w-4" />
      </Button>

      <h1 className="text-2xl sm:text-3xl font-bold text-primary text-left">
        Prompt
      </h1>

      <motion.div
        className="bg-primary/10 p-4 rounded-xl"
        variants={itemVariants}
      >
        <div className="flex flex-col sm:flex-row justify-between gap-3 items-center rounded-xl">
          <Input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            placeholder="Enter prompt and add to the cards.."
            className="text-base sm:text-xl border-0 focus-visible:ring-0 shadow-none p-0 bg-transparant flex-grow"
          />

          <div className="flex items-center gap-3">
            <Select
              value={outlines.length > 0 ? outlines.length.toString() : '0'}
            >
              <SelectTrigger className="w-fit gap-2 font-semibold shadow-xl">
                <SelectValue placeholder="Select number of cards" />
              </SelectTrigger>

              <SelectContent className="w-fit">
                {outlines.length === 0 ? (
                  <SelectItem value="0" className="font-semibold">
                    No cards
                  </SelectItem>
                ) : (
                  Array.from({ length: outlines.length }, (_, idx) => idx + 1).map(
                    (num) => (
                      <SelectItem
                        key={num}
                        value={num.toString()}
                        className="font-semibold"
                      >
                        {num} {num === 1 ? 'Card' : 'Cards'}
                      </SelectItem>
                    )
                  )
                )}
              </SelectContent>
            </Select>

            <Button
              variant="destructive"
              onClick={resetCards}
              size="icon"
              aria-label="Reset cards"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </motion.div>

      <CardList
        outlines={outlines}
        addOutline={addOutline}
        addMultipleOutlines={addMultipleOutlines}
        editingCard={editingCard}
        selectedCard={selectedCard}
        editText={editText}
        onEditChange={setEditText}
        onCardSelect={setSelectedCard}
        onCardDoubleClick={(id, title) => {
          setEditingCard(id)
          setEditText(title)
        }}
        setEditText={setEditText}
        setEditingCard={setEditingCard}
        setSelectedCard={setSelectedCard}
      />
      <Button
        onClick={handleAddCard}
        variant={'secondary'}
        className="w-full bg-primary-10"
      >
        Add Card
      </Button>

       {outlines?.length>0&&(
        <Button
          className="w-full"
          onClick={handleGenerate}
        >
           Generate PPT
        </Button>
       )}


    </motion.div>
  )
}

export default ScratchPage
