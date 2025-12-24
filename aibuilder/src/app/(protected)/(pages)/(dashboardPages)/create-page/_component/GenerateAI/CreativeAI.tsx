'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ChevronLeft, Loader2, RotateCcw } from 'lucide-react'

import { Button } from '@/src/components/ui/button'
import { Input } from '@/src/components/ui/input'
import { containerVariants, itemVariants } from '@/src/lib/constants'
import useCreativeAIStore from '@/src/store/useCreativeAIStore'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/src/components/ui/select'
import CardList from '../Common/CardList'
import { title } from 'process'
import usePromptStore from '@/src/store/usePromptStore'
import RecentPrompts from './RecentPrompts'
import { toast } from 'sonner'
import { generateCreativePrompt } from '@/src/actions/chatgpt'
import { OutlineCard } from '@/src/lib/types'
import { v4 as uuid, v4 } from 'uuid'
import { createProject } from '@/src/actions/project'
import { useSlideStore } from '@/src/store/useSlidesStore'

type Props = {
  onBack: () => void
}

const CreateAI = ({ onBack }: Props) => {
  const router = useRouter()
  const {setProject} = useSlideStore()
  const [editingCard,setEditingCard] = useState<string | null>(null)
  const [isGenerating,setIsGenerating] = useState(false)
  const [selectedCard,setSelectedCard] = useState<string | null>(null)
  const [editText,setEditText] = useState('')
  const [noOfCard, setNoOfCards] = useState<number>(0)
  const {prompts,addPrompt}= usePromptStore()


  const {  
    setCurrentAiPrompt,
     outlines,
     addOutline,
     addMultipleOutlines,
     currentAiPrompt,
     resetOutlines,
    } = useCreativeAIStore()

  const handleBack = () => {
    onBack()
  }

  const resetCards = () =>{
    setEditingCard(null)
    setSelectedCard(null)
    setEditText('')

    setCurrentAiPrompt('')
    resetOutlines()
  }
 
  const generateOutline = async() =>{
      if(currentAiPrompt === ''){
        toast.error('Error',{
          description:'Please enter a prompt to generate an outline.',
        })
        return
      }
      setIsGenerating(true)
      const res = await generateCreativePrompt(currentAiPrompt)
      if (res.status === 200 && res?.data?.outline){
        const cardData: OutlineCard[] = []
        res.data?.outlines.map((outlines:string,idx:number)=>{
          const newCard ={
            id:uuid(),
            title:outlines,
            order:idx+1,
          }
          cardData.push(newCard)
        })
        addMultipleOutlines(cardData)
        setNoOfCards(cardData.length)
        toast.success('Success',{
          description:'Outlines generated successfully'
        })
      } else {
        toast.error('Error',{
          description:'Failed to generate outline.Please try again.'
        })
      }
      setIsGenerating(false)
  }

  const handleGenerate = async () =>{
         setIsGenerating(true)
         if(outlines.length === 0){
          toast.error('Error',{
            description:'please add at least one card to generate slides',
          })
          return
        }
        try{
          const res = await createProject(
            currentAiPrompt,
            outlines.slice(0,noOfCard)
          )

          if(res.status !== 200 || !res.data){
            throw new Error('Unable to create project')
          }

          router.push(`/presentation/${res.data.id}/select-theme`)
          setProject(res.data)

          addPrompt({
            id:v4(),
            title:currentAiPrompt || outlines?.[0]?.title,
            outlines:outlines,
            createAt:new Date(). toISOString(),
          })

          toast.success('Succes',{
            description: 'project created successfully!',
          })
          setCurrentAiPrompt('')
          resetOutlines()
         }catch(error){
           console.log(error)
           toast.error('Error',{
            description:'Failed to create project',           
           })
         }finally{
           setIsGenerating(false)
         }
  }

  useEffect(()=>{
    setNoOfCards(outlines.length)
  },[outlines.length])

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
        Back
      </Button>

      <motion.div
        variants={itemVariants}
        className="text-center space-y-2"
      >
        <h1 className="text-4xl font-bold text-primary">
          Generate with <span className="text-vivid">Creative AI</span>
        </h1>
        <p className="text-secondary">
          What would you like to create today?
        </p>
      </motion.div>

      <motion.div
        className="bg-primary/10 p-4 rounded-xl"
        variants={itemVariants}
      >
        <div className="flex flex-col sm:flex-row justify-between gap-3 items-center rounded-xl">
          <Input
            value={currentAiPrompt || ''}
            onChange={(e) => setCurrentAiPrompt(e.target.value)}
            placeholder="Enter Prompt and add to the Cards..."
            className="text-base sm:text-xl border-0 focus-visible:ring-0 shadow-none p-0 bg-transparent flex-grow"
            required
          />

          <div className="flex items-center gap-3">
            <Select
              value={noOfCard.toString()}
              onValueChange={(value: string) =>
                setNoOfCards(parseInt(value))
              }
            >
              <SelectTrigger className="w-fit gap-2 font-semibold shadow-xl">
                <SelectValue placeholder="Select number of cards" />
              </SelectTrigger>

              <SelectContent className="w-fit">
                {outlines.length === 0 ? (
                  <SelectItem value="0" className="font-semibold">
                    No Card
                  </SelectItem>
                ) : (
                  Array.from(
                    { length: outlines.length },
                    (_, idx) => idx + 1
                  ).map((num) => (
                    <SelectItem
                      key={num}
                      value={num.toString()}
                      className="font-semibold"
                    >
                      {num} {num === 1 ? 'Card' : 'Cards'}
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
             
             <Button
               variant="destructive"
               onClick={resetCards}
               size="icon"
               aria-label='Reset cards'
             >
               <RotateCcw className='h-4 w-4'/>
             </Button>

          </div>
        </div>
      </motion.div>
      <div className='w-full flex justify-center items-center'>
          <Button
          className='font-medium text-lg flex gap-2 items-center'
          onClick={generateOutline}
          disabled={isGenerating}
          >
            {isGenerating ? (
                <>
                  <Loader2 className='animate-spin mr-2'/>Generating...
                </>
            ):(
                'Generate Outline'
            )}
          </Button> 
      </div>
 
        <CardList 
        outlines={outlines}
        addOutline={addOutline}
        addMultipleOutlines={addMultipleOutlines}
        editingCard={editingCard}
        selectedCard={selectedCard}
        editText={editText}
        onEditChange={setEditText}
        onCardSelect={setSelectedCard}
        setEditText={setEditText}
        setEditingCard={setEditingCard}
        setSelectedCard={setEditingCard}
        onCardDoubleClick={(id,title) =>{
          setEditingCard(id)
          setEditText(title)
        }}
        />
   
        {outlines.length>0&&(
          <Button
            className='w-full'
            //onClick={handleGenerate}
            disabled={isGenerating}
        >
          {isGenerating ?(
            <>
              <Loader2 className='animate-spin mr-2'/> Generating...
            </>
          ):(
            'Generate'
          )}
            {prompts?.length >0 && <RecentPrompts/>}
        </Button>)}
        
        </motion.div>
  )
}

export default CreateAI 