"use server"

import { error } from "console"
import { client } from "../lib/prisma"
import { OnAuthenticateUser } from "./user"
import { OutlineCard } from "../lib/types"
import { create } from "domain"
import { updateTag } from "next/cache"

export const getAllProjects = async () =>{
    try{
        const CheckUser = await OnAuthenticateUser()
        if(CheckUser?.status!==200 || !CheckUser.user){
            return{status:403,error:'User Not Authenticated'}
        }

        const project = await client.project.findMany({
            where:{
                userId:CheckUser.user.id,
                isDeleted:false,
            },
            orderBy:{
                updatedAt:'desc'
            },
        })

        if(project.length === 0){
            return{status:404,error:'No Projects Found'}
        }

        return{status:200,data:project}

    }catch(error){
        console.log('ERROR',error)
        return{status:500,error:'Internal Server Error'}
    }
}

export const getRecentProjects = async () => {
  try {
    const checkUser = await OnAuthenticateUser()
    if (checkUser?.status !== 200 || !checkUser.user) {
      return {
        status: 403,
        error: 'User not authenticated',
      }
    }

    const projects = await client.project.findMany({
      where: {
        userId: checkUser.user.id,
        isDeleted: false,
      },

          orderBy: {
          updatedAt: 'desc',
        },take: 5,
    })

          if (projects.length === 0) {
      return {
        status: 404,
        error: 'No recent projects available',
      }
    }

    return { status: 200, data: projects }
  } 
    catch (error) {
    console.error('🔴 ERROR', error)
    return {
      status: 500,
      error: 'Internal server error'
    }
  }
  
}

export const recoverProject = async(projectId: string)=>{
  try{
    const checkUser = await OnAuthenticateUser()
    if(checkUser?.status!==200 || !checkUser.user){
            return{status:403,error:'User Not Authenticated'}
        }
    
    const updateProject = await client.project.update({
      where: {
        id: projectId,
      },
      data: {
        isDeleted: false
      },
    })  
    
    if(!updateProject)
    {
      return{status:500,error:'Failed to recover project'}
    }
    return{status:200,data:updateProject}

  }catch (error){
         console.error('🔴 ERROR', error)
           return {
               status: 500,
      error: 'Internal server error'
    }
   }
}

// BEST PRACTICE DELETE
export const deleteProject = async (projectId: string) => {
  try {
    const checkUser = await OnAuthenticateUser()

    if (checkUser?.status !== 200 || !checkUser.user) {
      return { status: 403, error: 'User Not Authenticated' }
    }

    const updateProject = await client.project.update({
      where: {
        id: projectId,
        userId: checkUser.user.id, // security
      },
      data: {
        isDeleted: true,
      },
    })

    if (!updateProject) {
      return { status: 500, error: 'Failed to delete project' }
    }

    return { status: 200, data: updateProject }
  } catch (error) {
    console.error('🔴 ERROR', error)
    return {
      status: 500,
      error: 'Internal server error'
    }
  }
}

export const createProject = async (title:string,outlines:OutlineCard[])=>{
  try{
    if(!title || !outlines || outlines.length === 0){
      return{status:400,error:'Title and outlines are required.'}
    }

     const allOutlines = outlines.map((outlines)=>outlines.title)
     const checkUser = await OnAuthenticateUser()
     if(checkUser?.status !== 200 || !checkUser.user){
      return{status:403,error:'User not authenticated'}
     }

     const project = await client.project.create({
      data:{
        title,
        outlines:allOutlines,
        createAt:new Date(),
        updateAt:new Date(),
        userId:checkUser.user.id,
      },
     })

     if(!project){
      return{status:500,error:'Failed to create project'}
     }

     return{status:200,data:project}
  }catch(error){
    console.error('🔴 ERROR', error)
    return {status: 500,error: 'Internal server error'}
  }
}

export const getProjectById = async (projectId:string) =>{
    try{
      const checkUser = await OnAuthenticateUser()
      if(checkUser?.status !== 200 || !checkUser.user){
        return{status:403,error:'User not authenticated'}
      }

      const project = await client.project.findFirst({
        where: {id:projectId},
      }) 

      if(!project){
        return{status:404,error:'Project not found'}
      }

      return{status:200,data:project}

    }catch(error){
  
      console.error('Error',error)
      return{status:500,error:'Internal Server error'}
    }
}