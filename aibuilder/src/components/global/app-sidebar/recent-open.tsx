/**'use client'

import { Project } from '@/src/generated/prisma/client'
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '../../ui/sidebar'
import { Button } from '../../ui/button'
import { JsonValue } from '@/src/generated/prisma/runtime/client'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { useSlideStore } from '@/src/store/useSlidesStore'

type Props = {
  recentProjects: Project[]
}

const RecentOpen = ({ recentProjects }: Props) => {
  const router = useRouter()
  const { setSlides } = useSlideStore()

  const handleClick = (projectId: string, slides: JsonValue) => {
    if (!projectId || !slides) {
      toast.error('Project not found', {
        description: 'Please try again',
      })
      return
    }

    setSlides(JSON.parse(JSON.stringify(slides)))
    router.push(`/presentation/${projectId}`)
  }

  if (recentProjects.length === 0) return null

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Recently Opened</SidebarGroupLabel>

      <SidebarMenu>
        {recentProjects.map((item) => (
          <SidebarMenuItem key={item.id}>
            <SidebarMenuButton
              asChild
              tooltip={item.title}
              className="hover:bg-primary-80"
            >
              <Button
                variant="link"
                onClick={() => handleClick(item.id, item.slides)}
                className="text-xs items-center justify-start"
              >
                <span>{item.title}</span>
              </Button>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  )
}

export default RecentOpen **/

'use client'

import { Project } from '@/src/generated/prisma/client'
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '../../ui/sidebar'
import { Button } from '../../ui/button'
import { JsonValue } from '@/src/generated/prisma/runtime/client'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { useSlideStore } from '@/src/store/useSlidesStore'

type Props = {
  recentProjects?: Project[]
}

const RecentOpen = ({ recentProjects = [] }: Props) => {
  const router = useRouter()
  const { setSlides } = useSlideStore()

  const handleClick = (projectId: string, slides: JsonValue) => {
    if (!projectId || !slides) {
      toast.error('Project not found', {
        description: 'Please try again',
      })
      return
    }

    setSlides(JSON.parse(JSON.stringify(slides)))
    router.push(`/presentation/${projectId}`)
  }

  if (recentProjects.length === 0) return null

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Recently Opened</SidebarGroupLabel>

      <SidebarMenu>
        {recentProjects.map((item) => (
          <SidebarMenuItem key={item.id}>
            <SidebarMenuButton asChild tooltip={item.title}>
              <Button
                variant="link"
                onClick={() => handleClick(item.id, item.slides)}
                className="text-xs items-center justify-start"
              >
                <span>{item.title}</span>
              </Button>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  )
}

export default RecentOpen

