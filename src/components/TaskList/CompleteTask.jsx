import React from 'react'

const CompleteTask = ({ data }) => {
  console.log('CompleteTask received:', data);
  return (
    <div className='flex-shrink-0 h-full w-[300px] p-5 bg-blue-400 rounded-2xl'>
        <div className='flex justify-between items-center'>
            <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>{data?.category || 'No Category'}</h3>
            <h4 className='text-sm'>{data?.date || 'No Date'}</h4>
        </div>
        <h2 className='mt-5 text-2xl font-semibold'>{data?.title || 'No Title'}</h2>
        <p className='text-sm mt-2'>{data?.description || 'No Description'}</p>
        <div className='mt-4'>
            <button className='bg-green-500 py-1 px-2 text-sm'>
                Completed
            </button>
        </div>
    </div>
  )
}

export default CompleteTask