/**"use client"

import { url } from "inspector";
import Link from "next/link";
import React from "react";
import { SidebarGroup, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "../../ui/sidebar";
import { usePathname } from "next/navigation";

type Props =
             {}

    const NavMain =({
        items,
    }:{
        items:{
            title:string
            url:string
            icon: React.FC<React.SVGProps<SVGAElement>>
            isActive?: boolean
            items?:{
                title:string
                url:string
        
            }[]
        }[]
    }) =>{
        const pathname =usePathname()
       return (
    <SidebarGroup className="p-0">
      <SidebarMenu>
        {items.map((item) => (
          <SidebarMenuItem key={item.title}>
            <SidebarMenuButton
              asChild
              tooltip={item.title}
              className={`${
                pathname.includes(item.url) && 'bg-muted'}`}>

              <Link href={item.url} className={`text-lg ${pathname.includes(item.url) && 'font-bold' }`}>
                <item.icon className="text-lg" />
                <span>{item.title}</span>
              </Link>

            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );

}

export default NavMain**/

"use client";

import Link from "next/link";
import React from "react";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../../ui/sidebar";
import { usePathname } from "next/navigation";

type NavItem = {
  title: string;
  url: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  isActive?: boolean;
  items?: {
    title: string;
    url: string;
  }[];
};

const NavMain = ({ items }: { items: NavItem[] }) => {
  const pathname = usePathname();

  return (
    <SidebarGroup className="p-0">
      <SidebarMenu>
        {items.map((item) => (
          <SidebarMenuItem key={item.title}>
            <SidebarMenuButton
              asChild
              tooltip={item.title}
              className={pathname.includes(item.url) ? "bg-muted" : ""}
            >
              <Link
                href={item.url}
                className={`flex items-center gap-2 text-lg ${
                  pathname.includes(item.url) ? "font-bold" : ""
                }`}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.title}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
};

export default NavMain;
