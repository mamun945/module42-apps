import AddTask from "@/component/AddTask/AddTask";
import TaskCard from "@/component/Task/TaskCard";
import { createATask } from "@/lib/action";
import { getTask } from "@/lib/task"


const TaskPage = async() => {
    const tasks = await getTask();
    // console.log(tasks , 'task component')
  return (
    <div className="container mx-auto">
      <h1 className="mb-5">taks length: {tasks.length}</h1>
      <AddTask createATask={createATask}></AddTask>
      <div className="grid grid-cols-4 gap-3 mt-6">
        {
          tasks.map(task => <TaskCard key={task.id} task={task}></TaskCard>)
        }
      </div>
    </div>
  )
}

export default TaskPage
