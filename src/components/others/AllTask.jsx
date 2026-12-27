import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const AllTask = () => {
  const { userData } = useContext(AuthContext);

  const getTaskCounts = (tasks = []) => {
    return {
      newTasks: tasks.filter(task => task.NewTask).length,
      activeTasks: tasks.filter(task => task.active).length,
      completedTasks: tasks.filter(task => task.CompleteTask).length,
      failedTasks: tasks.filter(task => task.FailedTask).length
    };
  };

  return (
    <div className="bg-[#1c1c1c] p-5 rounded mt-5 ">
      {/* Header Row */}
      <div className="bg-gray-800 mb-2 py-2 px-4 flex justify-between rounded">
        <h2 className="text-lg font-medium w-1/5 text-gray-200">Employee Name</h2>
        <h3 className="text-lg font-medium w-1/5 text-blue-300">New Task</h3>
        <h5 className="text-lg font-medium w-1/5 text-yellow-300">Active Task</h5>
        <h5 className="text-lg font-medium w-1/5 text-green-300">Completed</h5>
        <h5 className="text-lg font-medium w-1/5 text-red-300">Failed</h5>
      </div>

      {/* Employee Task List */}
      <div className="">
        {userData.employees?.map((elem) => {
          const taskCounts = getTaskCounts(elem.tasks);
          return (
            <div
              key={elem.id}
              className="bg-gray-700 mb-2 py-2 px-4 flex justify-between rounded hover:bg-gray-600 transition-colors"
            >
              <h2 className="text-lg font-medium w-1/5 text-gray-200">{elem.firstName}</h2>
              <h3 className="text-lg font-medium w-1/5 text-blue-300">{taskCounts.newTasks}</h3>
              <h5 className="text-lg font-medium w-1/5 text-yellow-300">{taskCounts.activeTasks}</h5>
              <h5 className="text-lg font-medium w-1/5 text-green-300">{taskCounts.completedTasks}</h5> 
              <h5 className="text-lg font-medium w-1/5 text-red-300">{taskCounts.failedTasks}</h5>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AllTask;
