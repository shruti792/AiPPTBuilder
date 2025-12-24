'use server'
import { currentUser, auth, clerkClient } from "@clerk/nextjs/server";
import { client } from "../lib/prisma";


export const OnAuthenticateUser = async () =>{
  try{
    const user = await currentUser()
    if(!user){
      return{status:403}
    }

    const userExist = await client.user.findUnique({
      where:{
        clerkId:user.id, 
      },
      include:{
        PurchasedProjects:{
          select:{
            id:true,
          },
        },
      },
    })

    if(userExist){
      return{
        status:200,
        user:userExist,
      }
    }

    const newUser = await client.user.create({
      data:{
                clerkId:user.id,
                email:user.emailAddresses[0].emailAddress,
                name:user.firstName +" "+ user.lastName,
                profileImage:user.imageUrl,
      },
    })

    if(newUser){
            return{status:201,user:newUser}
    }

     if(newUser){
      return{status:201,user:newUser}
     }

  }catch(error){
    console.log('ERROR',error)
    return{status:500,error:'Internal Server Error'}
  }
}





/**import { currentUser } from "@clerk/nextjs"
import { client } from "../lib/prisma";

export const OnAuthenticateUser = async ()=>{
    try{
        const user = await currentUser()
        if(!user){
            return{status:403}
        }

        const userExist = await client.user.findUnique({
            where:{
                clerkId:user.id,
            },
            include:{
                PurchasedProjects:{
                    select:{
                        id: true,
                    },
                },
            },
        })

        if(userExist){
            return{
                status:200,
                user:userExist,
            }
            return{status:400}
        }

        const newUser = await client.user.create({
            data:{
                clerkId:user.id,
                email:user.emailAddresses[0].emailAddress,
                name:user.firstName+" "+user.lastName,
                profileImage:user.imageUrl,

            },
        })

        if(newUser){
            return{status:201,user:newUser}
        }

    }catch(error){
        console.log('ERROR',error)
        return{status:500}
    }
    
}**/

/**import { currentUser } from "@clerk/nextjs"
import { client } from "../lib/prisma";

export const OnAuthenticateUser = async () => {
  try {
    const user = await currentUser();

    if (!user) {
      return { status: 403 };
    }

    // Check if user exists in DB
    const userExist = await client.user.findUnique({
      where: {
        clerkId: user.id,
      },
      include: {
        PurchasedProjects: {
          select: {
            id: true,
          },
        },
      },
    });

    if (userExist) {
      return {
        status: 200,
        user: userExist,
      };
    }

    // Create new user if not exist
    const newUser = await client.user.create({
      data: {
        clerkId: user.id,
        email: user.emailAddresses?.[0]?.emailAddress || "", // safer
        name: `${user.firstName} ${user.lastName}`,
        profileImage: user.imageUrl,
      },
    });

    return { status: 201, user: newUser };
  } catch (error) {
    console.error("ERROR", error);
    return { status: 500 };
  }
};
**/
    
