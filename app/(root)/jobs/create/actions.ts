

"use server";
 
import { auth } from "@clerk/nextjs/server";

import { prisma } from "@/lib/prisma";
 
export async function createJob(formData: {

  title: string;

  company: string;

  location: string;

  salary: string;

  jobType: string;

  description: string;

}) {

  try {


    const { userId, sessionClaims } = await auth();
 
if (!userId) {

  return { error: "You must be signed in." };

}
 
if (sessionClaims?.metadata?.role !== "recruiter") {

  return { error: "Only recruiters can create jobs." };

}
 
 
    // Validate the submitted information

    const { title, company, location, salary, jobType, description } =

      formData;
 
    if (

      !title.trim() ||

      !company.trim() ||

      !location.trim() ||

      !salary.trim() ||

      !description.trim()

    ) {

      return { error: "Please complete all required fields." };

    }
 
    // Save the job in Supabase

    await prisma.job.create({

      data: {

        title: title.trim(),

        company: company.trim(),

        location: location.trim(),

        salary: salary.trim(),

        jobType,

        description: description.trim(),

        recruiterClerkId: userId,

      },

    });
 
    return { success: true };

  } catch (error) {

    console.error("Create job error:", error);
 
    return { error: "Something went wrong while creating the job." };

  }

}

 