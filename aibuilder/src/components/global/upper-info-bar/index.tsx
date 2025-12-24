import { User } from '@/src/generated/prisma/client'
import {SidebarTrigger} from '@/src/components/ui/sidebar'
import React from 'react'
import { Separator } from '@radix-ui/react-separator'
import SearchBar from './upper-info-searchbar'
import ThemeSwitcher from '../mode-toggel'
import { Button } from '../../ui/button'
import { Upload } from 'lucide-react'
import NewProjectButton from './new-project-button'


type Props = {
  user: User
  children: React.ReactNode
}


const UpperInfoBar = ({ user }: Props) => {
  return (
    <header className="sticky top-0 z-[10] flex shrink-0 flex-wrap items-center gap-2 border-b bg-background p-4 justify-between">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="h-4" />
      </div>

      <div className="w-full max-w-[95%] flex items-center justify-between gap-4 flex-wrap">
        <SearchBar />
        <ThemeSwitcher />

        <div className="flex gap-4 flex-wrap">
          <Button
            disabled
            className="rounded-lg font-semibold"
          >
            <Upload className="mr-2 h-4 w-4" />
            Import
          </Button>

          <NewProjectButton user={user} />
        </div>
      </div>
    </header>
  )
}

export default UpperInfoBar