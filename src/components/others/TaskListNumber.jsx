import React from 'react'

const TaskListNumber = ({data}) => {
  return (
    <div className='flex mt-10 justify-between gap-5 screen'>
    <div className=' rounded-2xl w-[45%] bg-red-400 px-9 py-6'>
      <h2 className='text-3xl font-semibold'>{data.taskSummary.newTask}</h2>
    <h3 className='text-xl font-medium'>New Task</h3>
    </div>
    <div className=' rounded-2xl w-[45%] bg-blue-400 px-9 py-6'>
      <h2 className='text-3xl font-semibold'>{data.taskSummary.completed}</h2>
    <h3 className='text-xl font-medium'>Completed Task</h3>
    </div>
    <div className=' rounded-2xl w-[45%] bg-green-400 px-9 py-6'>
      <h2 className='text-3xl font-semibold'>{data.taskSummary.active}</h2>
    <h3 className='text-xl font-medium'>Active Task</h3>
    </div>
    <div className=' rounded-2xl w-[45%] bg-yellow-400 px-9 py-6'>
      <h2 className='text-3xl font-semibold'>{data.taskSummary.failed}</h2>
    <h3 className='text-xl font-medium'>Failed Task</h3>
    </div>
    </div>
  )
}

export default TaskListNumber