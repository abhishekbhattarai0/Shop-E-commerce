// // import { PrismaClient } from "../generated/prisma/client";

// import { PrismaClient } from "../generated/prisma/client";


// const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

// export const prisma =
//   globalForPrisma.prisma ??
//   new PrismaClient({
//     accelerateUrl: "prisma://localhost:4466",
//     log: ["query", "error"], // optional logging
//   });

// if (process.env.NODE_ENV !== "production") {
//   globalForPrisma.prisma = prisma;
// }

import "dotenv/config";
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../generated/prisma/client'

const connectionString = 'postgresql://user:pass@localhost:5432/eshop'
console.log(connectionString)

const adapter = new PrismaPg({ connectionString })
const prisma = new PrismaClient({ adapter })

export { prisma }
