'use client'
import { getProjectById } from "@/src/actions/project"
import { themes } from "@/src/lib/constants"
import { useSlideStore } from "@/src/store/useSlidesStore"
import { Loader2 } from "lucide-react"
import { useTheme } from "next-themes"
import { useParams, useRouter } from "next/navigation"
import React, { useEffect, useState } from "react"
import { DndProvider } from "react-dnd"
import { toast } from "sonner"

type Props = {}

const page = (props: Props) => {
  const params = useParams()
  const router = useRouter()
  const { setTheme } = useTheme()
  const [isLoading, setIsLoading] = useState(true)

  const {
    setSlides,
    setProject,
    currentTheme,
    setCurrentTheme,
  } = useSlideStore()

  useEffect(() => {
    ;(async () => {
      try {
        const res = await getProjectById(
          params.presentationId as string
        )

        if (res.status !== 200 || !res.data) {
          toast.error('Error', {
            description: 'Unable to fetch project',
          })
          router.push('/dashbord')
          return
        }

        const findTheme = themes.find(
          (theme) => theme.name === res.data.themeName
        )

        setCurrentTheme(findTheme || themes[0])
        setTheme(findTheme?.type === 'dark' ? 'dark' : 'light')
        setProject(res.data)
        setSlides(
          JSON.parse(JSON.stringify(res.data.slides))
        )
      } catch (error) {
        toast.error('Error', {
          description: 'An unexpected error occurred',
        })
      } finally {
        setIsLoading(false)
      }
    })()
  }, [])

  if(isLoading){
    return(
        <div className="flex items-center justify-center h-screen">
            <Loader2 className="w-8 h-8 animate-spin text-primary"/>
        </div>
    )
  }

  return <DndProvider></DndProvider>
}

export default page
