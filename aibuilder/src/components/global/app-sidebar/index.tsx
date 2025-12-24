"use client"
import {
  Sidebar,SidebarContent,SidebarFooter,SidebarGroup,SidebarHeader,
  SidebarMenuButton,
} from "@/src/components/ui/sidebar"

import { Project,User} from "@/src/generated/prisma/client";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import React from "react";
import NavMain from "./nav-main";
import RecentOpen from "./recent-open";
import { data } from "@/src/lib/constants";
import NavFooter from "./nav-footer";

const AppSidebar =({
    recentProjects,
    user,
    ...props
}:{
 
  recentProjects?: Project[] 

}&{user:User}&React.ComponentProps<typeof Sidebar>)=>{
  return (
    <Sidebar 
    collapsible="icon"
    className="max-w-[212px] bg-background-90"{...props}>

      <SidebarHeader  className="pt-6 px-2 pb-0">
        <SidebarMenuButton 
        size={'lg'} 
        className="data-[state=open]:text-sidebar-accent-foreground">
            <div className="flex aspect-squre size-8 items-center justify-center rounded-lg text-sidebar-primary-foreground">
                <Avatar className="h-10 w-10 rounded-lg">
                    <AvatarImage/>
                    <AvatarFallback className="rounded-lg">VI</AvatarFallback>
                </Avatar>
            </div>
            <span className="truncate text-primary text-3xl font-semibold">
                  aibuilder
            </span>
            </SidebarMenuButton>
            </SidebarHeader>
      <SidebarContent className="px-2 mt-10 gap-y-6">
    
       <NavMain items={data.NavMain} /> 
       <RecentOpen recentProjects={recentProjects} />

      </SidebarContent>
      <SidebarFooter>
        <NavFooter prismaUser={user}/>
      </SidebarFooter>
    </Sidebar>
  )
}

export default AppSidebar 

