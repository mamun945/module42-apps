import task from '../data/data.json'

export const getTask = async()=>{
   return task;
}

export const postTask = async(newTask) =>{
  newTask.id = task.length + 1;
  task.push(newTask)
  return{success:true, message: 'task added successfully'}
}