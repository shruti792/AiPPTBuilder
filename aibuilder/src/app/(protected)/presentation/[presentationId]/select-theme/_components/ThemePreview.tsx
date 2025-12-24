import { useSlideStore } from "@/src/store/useSlidesStore"
import { redirect, useParams } from "next/navigation"
import { useRouter } from "next/router"
import { useAnimate, useAnimation } from "framer-motion"
import React, { useEffect, useState } from "react"
import { Theme } from "@/src/lib/types"
import { se } from "date-fns/locale"
import { Button } from "@/src/components/ui/button"

type Props = {}

const ThemePreview = (props:Props)=>{
    const param = useParams()
    const router = useRouter()
    const controls = useAnimation()
    const {currentTheme,setCurrentTheme,project} = useSlideStore()

    const [selectedTheme,setSelectedTheme]=useState<Theme>
    (currentTheme)
    useEffect(()=>{
        if(project?.slides){
            redirect(`/presentation/${param.presentationId }`)
        }
    },[project])

    useEffect(()=>{
        controls.start('visible')
    },[controls,selectedTheme])

    const leftCardContent = (
        <div className="space-y4">
            <div
              className="rounded-xl p-6"
              style={{backgroundColor : selectedTheme.accentColor+'10'}}
            >
                <h3
                  className="text-xl font-semibold mb-4"
                  style={{color: selectedTheme.accentColor}}
                >
                    Quick Start Guide
                </h3>
                <ol
                   className="list-decimal list-inside space-y-2"
                   style={{color:selectedTheme.accentColor}}
                >
                    <li>Choose a theme</li>
                    <li>Customize Colors and fonts</li>
                    <li>Add your content</li>
                    <li>Preview and publish</li>
                </ol>
            </div>
            <Button
              className="w-full h-12 text-lg font-medium"
              style={{
                backgroundColor:selectedTheme.accentColor,
                color:selectedTheme.accentColor,
              }}
            >
               Get Started
            </Button>
        </div>
    )

     const mainCardContent =(
        <div className="space-y-6">
            <div className="grid grid-col-1 md:grid-cols-2 gap-4">
                <div
                 className="rounded-xl p-6"
                 style={{backgroundColor:selectedTheme.accentColor+'10'}}
                >
                  <p style={{color:selectedTheme.accentColor}}>
                    This is a smart layout:it acts as text box.
                  </p>
                </div>

                <div
                 className="rounded-xl p-6"
                 style={{backgroundColor:selectedTheme.accentColor+'10'}}
                >
                  <p style={{color:selectedTheme.accentColor}}>
                    you can get these by typing/smart
                  </p>
                </div>
            </div>
            <div className="flex flex-wrap gap-4">
                <Button
                  className="h-12 px-6 text-lg font-medium"
                  style={{
                    backgroundColor:selectedTheme.accentColor,
                    color:selectedTheme.fontColor,
                  }}
                >
                   primary button
                </Button>
                <Button
                  variant="outline"
                  className="h-12 px-6 text-lg font-medium"
                  style={{
                    backgroundColor:selectedTheme.accentColor,
                    color:selectedTheme.fontColor,
                  }}
                >
                   Secondary button
                </Button>
            </div>
        </div>
     )

     const rightCardContent = (
        <div className="space-y-4"></div>
     )
       
}
export default ThemePreview