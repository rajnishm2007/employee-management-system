import React, { useContext } from "react";
import { useState } from "react";
import NewTask from "../TaskList/NewTask";
import FailedTask from "../TaskList/FailedTask";
import CompleteTask from "../TaskList/CompleteTask";
import { AuthContext } from "../../context/AuthProvider";

const CreateTask = () => {
  const { userData, setUserData } = useContext(AuthContext);

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [assignTo, setAssignTo] = useState("");
  const [category, setCategory] = useState("");
  const [newTask, setNewTask] = useState({});

  const submitHandler = (e) => {
    e.preventDefault();

    try {
      // Create task object directly
      const taskObject = {
        id: Date.now(), // Add unique id
        title: taskTitle,
        description: taskDescription,
        date: taskDate,
        category,
        active: false,
        newTask: true,
        failed: false,
        completed: false,
      };

      // Get current employees data from context
      const updatedEmployees = [...userData.employees];
      console.log(
        "Current employees data:",
        JSON.stringify(updatedEmployees, null, 2)
      );
      console.log(
        "Task object to be added:",
        JSON.stringify(taskObject, null, 2)
      );
      console.log("Looking for employee:", assignTo);

      let employeeFound = false;
      let updatedEmployee = null;

      updatedEmployees.forEach((elem, index) => {
        console.log("Checking employee:", elem.firstName);
        if (assignTo === elem.firstName) {
          employeeFound = true;
          if (!elem.tasks) {
            elem.tasks = [];
          }
          elem.tasks.push(taskObject);

          // Update task summary
          elem.taskSummary = elem.taskSummary || {
            active: 0,
            newTask: 0,
            completed: 0,
            failed: 0,
          };
          elem.taskSummary.newTask += 1;

          updatedEmployee = elem;
          updatedEmployees[index] = elem;
        }
      });

      if (!employeeFound) {
        console.log("No matching employee found for:", assignTo);
        alert("No employee found with name: " + assignTo);
      } else {
        // Update both context and localStorage
        const updatedUserData = {
          ...userData,
          employees: updatedEmployees,
        };

        setUserData(updatedUserData);
        localStorage.setItem("employees", JSON.stringify(updatedEmployees));

        console.log(
          "Updated employee data:",
          JSON.stringify(updatedEmployee, null, 2)
        );

        alert("Task created successfully!");
        // Clear form fields
        setTaskTitle("");
        setTaskDescription("");
        setTaskDate("");
        setAssignTo("");
        setCategory("");
      }
    } catch (error) {
      console.error("Error creating task:", error);
      alert("Error creating task. Please check the console for details.");
    }
  };

  return (
    <div className="p-5 bg-[#1c1c1c] mt-5 rounded">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex w-full flex-wrap  items-start justify-between"
      >
        <div className="w-1/2">
          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Task Title</h3>
            <input
              value={taskTitle}
              onChange={(e) => {
                setTaskTitle(e.target.value);
              }}
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4"
              type="text"
              placeholder="Make a UI design"
            />
          </div>
          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Date</h3>
            <input
              value={taskDate}
              onChange={(e) => {
                setTaskDate(e.target.value);
              }}
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4"
              type="date"
              placeholder="dd/mm/yyyy"
            />
          </div>
          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Assign To</h3>
            <input
              value={assignTo}
              onChange={(e) => {
                setAssignTo(e.target.value);
              }}
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4"
              type="text"
              placeholder="employee name"
            />
          </div>
          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Category</h3>
            <input
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
              }}
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4"
              type="text"
              placeholder="Design,Development,etc..."
            />
          </div>
        </div>
        <div className="w-2/5 flex flex-col items-start">
          <h3 className="text-sm text-gray-300 mb-0.5">Description</h3>
          <textarea
            value={taskDescription}
            onChange={(e) => {
              setTaskDescription(e.target.value);
            }}
            className="w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400"
            name=""
            id=""
          ></textarea>
          <button className="bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full">
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;

// localStorage.clear()
