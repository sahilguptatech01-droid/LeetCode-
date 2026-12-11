import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.problem.createMany({
    data: [
      {
        question: "Two Sum",
        description: "Find two numbers that add up to the target.",
      },
      {
        question: "Reverse String",
        description: "Reverse the given string.",
      },
      {
        question: "Palindrome Number",
        description: "Check if a number is a palindrome.",
      },
      {
        question: "FizzBuzz",
        description: "Print numbers from 1 to n.",
      },
      {
        question: "Valid Parentheses",
        description: "Check if the brackets are valid.",
      },
      {
        question: "Maximum Subarray",
        description: "Find the contiguous subarray with the largest sum.",
      },
      {
        question: "Binary Search",
        description: "Find the target value in a sorted array.",
      },
      {
        question: "Climbing Stairs",
        description: "Find the number of ways to climb n stairs.",
      },
      {
        question: "Merge Sorted Array",
        description: "Merge two sorted arrays.",
      },
      {
        question: "Remove Duplicates",
        description: "Remove duplicates from a sorted array.",
      },
    ],
  });

  console.log("10 problems seeded successfully.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });