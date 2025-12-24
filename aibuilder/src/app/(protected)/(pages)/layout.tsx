import { getRecentProjects } from "@/src/actions/project";
import { OnAuthenticateUser } from "@/src/actions/user";
import AppSidebar from "@/src/components/global/app-sidebar";
import UpperInfoBar from "@/src/components/global/upper-info-bar";
import { SidebarInset, SidebarProvider } from "@/src/components/ui/sidebar";
import { redirect } from "next/navigation";
import React from "react";

type Props = { children: React.ReactNode };

const Layout = async ({ children }: Props) => {
  const recentProjects = await getRecentProjects()
  const checkUser = await OnAuthenticateUser()

  if (!checkUser?.user) {
    redirect("/sign-in")
  }

  return (
    <SidebarProvider>
         <AppSidebar user={checkUser.user}recentProjects={recentProjects.data || []}/>
         <SidebarInset>
          <UpperInfoBar user={checkUser.user}>
              <div className="p-4">{children}</div>
          </UpperInfoBar>
         </SidebarInset>
    </SidebarProvider>
  )
}

export default Layout;



/**import { OnAuthenticateUser } from "@/src/actions/user";
import AppSidebar from "@/src/components/global/app-sidebar";
import { SidebarProvider } from "@/src/components/ui/sidebar";
import { redirect } from "next/navigation";
import React from "react";

type Props = { children: React.ReactNode }


const Layout = async ({children}:Props)=>{
    //const recent Projects = await getRecentProjects();
    const checkUser = await OnAuthenticateUser()

    if(!checkUser?.user){
        redirect("/sign-in");
    }

    return(
        <SidebarProvider>
           <AppSidebar></AppSidebar>
        </SidebarProvider>
    )
}

export default Layout**/
