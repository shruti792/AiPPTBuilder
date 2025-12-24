'use client'
import {Plus} from 'lucide-react'
import {useRouter} from 'next/navigation'
import { Button } from '@/src/components/ui/button'
import { User } from '@/src/generated/prisma/client'
import React from 'react'

type Props = {}

const NewProjectButton = ({user}:{user:User})=>{
    const router = useRouter()

    return(
        <Button  size={'lg'} 
          className='rounded-lg font-semibold'
          disabled={!user.subscription}
          onClick={()=> router.push('/create-page')}
          >
            <Plus/>
            New Project
        </Button>
    )
}

export default NewProjectButton