import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

import { singleton } from "./singleton.server";

const prisma = singleton("prisma", () => {
  const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
  });
  return new PrismaClient({ adapter });
});
prisma.$connect();

export { prisma };
