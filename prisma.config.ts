// Prisma configuration
// Configure Prisma via prisma/schema.prisma directly
import "dotenv/config";

// Export configuration for use in other files
export const prismaConfig = {
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env.DATABASE_URL,
  },
};