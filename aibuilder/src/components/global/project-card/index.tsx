'use client'

import React, { useState } from 'react'
import { JsonValue } from '@/src/generated/prisma/runtime/client'
import { itemVariants, themes } from '@/src/lib/constants'
import { useSlideStore } from '@/src/store/useSlidesStore'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import ThumbnailPreview from './thumbnail-preview'
import AlertDialogBox from '../alert-dialog'
import { Button } from '../../ui/button'
import { timeAgo } from '@/src/lib/utils'
import { toast } from 'sonner'
import { deleteProject, recoverProject } from '@/src/actions/project'

type Props = {
  projectId: string
  title: string
  createdAt: string
  isDelete?: boolean
  slideData: JsonValue
  themeName:string
}

const ProjectCard = ({
  createdAt,
  projectId,
  slideData,
  title,
  themeName,
  isDelete,
}: Props) => {
  const [loading,setloading] = useState(false)
  const [open,setOpen] = useState(false)
  const { setSlides } = useSlideStore()
  const router = useRouter()

  const handleNavigation = () => {
    setSlides(JSON.parse(JSON.stringify(slideData)))
    router.push(`/presentation/${projectId}`)
  }

    const theme = themes.find((theme)=> theme.name === themeName ) || themes[0]

    const handleRecover = async () =>{
      setloading(true)
      if(!projectId){
        setloading(false)
        toast('Error',{
          description:'project not found.',
        })
        return
      }try{
        const res = await recoverProject(projectId)
        if(res.status !== 200){
           toast.error('Oppse!',{
           description:res.error || 'Something went Wrong',
        })
        }
        setOpen(false)
        router.refresh();
        toast.success('Success',{
          description:'Project recoverd successfully',
        })
      }catch(error){
           console.log(error)
           toast.error('Oppse!',{
           description:'Something went wrong.Please contact support.',
        })
      }
    }
 
    const handleDelete = async () => {
  setloading(true)

  if (!projectId) {
    setloading(false)
    toast('Error', {
      description: 'Project not found.',
    })
    return
  }

  try {
    const res = await deleteProject(projectId)

    if (res.status !== 200) {
      toast.error('Oppse!', {
        description: res.error || 'Something went Wrong',
      })
      return
    }

    setOpen(false)
    router.refresh()

    toast.success('Success', {
      description: 'Project deleted successfully',
    })
  } catch (error) {
    console.log(error)
    toast.error('Oppse!', {
      description: 'Something went wrong.Please contact support.',
    })
  } finally {
    setloading(false)
  }
}

    
  return (
    <motion.div
      className={`group w-full flex flex-col gap-y-3 rounded-xl p-3 transition-colors ${
        !isDelete ? 'hover:bg-muted/50' : ''
      }`}
      variants={itemVariants}
      initial="hidden"
      animate="visible"
    >
      <div
        className="relative aspect-[16/10] overflow-hidden rounded-lg cursor-pointer"
        onClick={handleNavigation}
      >
       </div>
        <div className='w-full'>
            <div className='space-y-1'>
                <h3 className='font-semibold text-base text-primary line-clamp-1'>
                    {title} This is a titles that i want to see 
                </h3>
                <div className='flex w-full justify-betwwen items-center gap-2'>
                    <p className='text-sm text-muted-foreground' suppressHydrationWarning>
                        {timeAgo(createdAt)}
                    </p>
                    {!isDelete?(
                    <AlertDialogBox description='This will recover your project and restore your data.' 
                      className='bg-green-500 text-white dark:bg-green-600 hover:bg-green-600 dark:hover:bg-green-700'
                      loading={loading}
                      open={open}
                      onClick={handleRecover}
                      handleOpen={()=>setOpen(!open)}>
                      <Button 
                        size="sm"
                        variant="ghost"
                        className='bg-background-80 dark:hover:bg-background-90'
                        disabled={loading}
                        >
                            Recover
                          </Button>
                             </AlertDialogBox>
                            ):(
                                  <AlertDialogBox description='This will delete your project and send to trash.' 
                      className='bg-red-500 text-white dark:bg-red-600 hover:bg-red-600 dark:hover:bg-red-700'
                      loading={loading}
                      open={open}
                      onClick={handleDelete}
                      handleOpen={()=>setOpen(!open)}>
                      <Button 
                        size="sm"
                        variant="ghost"
                        className='bg-background-80 dark:hover:bg-background-90'
                        disabled={loading}
                        >
                           Delete
                          </Button>
                             </AlertDialogBox>
                                 )}

                </div>
            </div>
        </div>
    </motion.div>
  )
}

export default ProjectCard
