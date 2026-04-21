import { revalidatePath } from "next/cache";
import { postTask } from "./task";

export const createATask = async(FormData)=>{
    'use server'
    // const title = FormData.get('title');
    // const description = FormData.get('description');
    // const priority = formData.get('priority');
    // const status = formData.get('status');
    // const assignedTo = formData.get('assignedTo');
    // const newTask = {title, description, priority, status, assignedTo}
    console.log('hello mamun');
    const newTask = Object.fromEntries(FormData.entries());

    console.log('adding a task with name', newTask);
   const res = await postTask(newTask);
   console.log(res)
   if(res.ok){
    revalidatePath('/task')
   }
   return res;

}