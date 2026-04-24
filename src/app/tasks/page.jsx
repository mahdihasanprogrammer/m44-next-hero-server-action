import FormModal from '@/component/FormModal';
import TaskCard from '@/component/TaskCard';
import { createATask } from '@/lib/actions';
import { getTasks } from '@/lib/tasks';
import React from 'react';

const TasksPage = async() => {

    const tasks = await getTasks();
    // console.log(tasks, 'this is tasks')

    return (
        <div className='px-8 space-y-4'>
            <h1 className='text-3xl font-bold'>task:  {tasks.length}</h1>
            
            <FormModal createATask={createATask}/>
            <div className='grid grid-cols-3 gap-5'>
                {
                    tasks.map(task => <TaskCard key={task.id} task ={task}/>)
                }
            </div>
           
        </div>
    );
};

export default TasksPage;