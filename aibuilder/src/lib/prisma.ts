import { PrismaClient } from "@/src/generated/prisma";
import { withAccelerate } from "@prisma/extension-accelerate";

declare global {
  var prisma: ReturnType<typeof PrismaClient.prototype.$extends> | undefined;
}

export const client =
  globalThis.prisma || new PrismaClient().$extends(withAccelerate());

if (process.env.NODE_ENV !== "production") {
  globalThis.prisma = client;
}


/**import { PrismaClient } from "@/src/generated/prisma";
import { log } from "console";

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}
export const client = globalThis.prisma || new PrismaClient()


if (process.env.NODE_ENV !== "production") {
  globalThis.prisma = client;
}**/


/**import { Prisma, PrismaClient } from "@/src/generated/prisma/client";

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

export const client = globalThis.prisma || new PrismaClient(undefined as any)
  

if (process.env.NODE_ENV !== "production") globalThis.prisma = client;**/

