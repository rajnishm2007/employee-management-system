import React from "react";
import Header from "../others/Header";
import TaskListNumber from "../others/TaskListNumber";
import TaskList from "../TaskList/TaskList";

const EmployeeDashboard = (props) => {
  console.log(
    "EmployeeDashboard received data:",
    JSON.stringify(props.data, null, 2)
  );
  return (
    <div className="p-10 bg-[#1C1C1C] h-screen">
      <Header handleLogout={props.handleLogout} data={props.data} />
      <TaskListNumber data={props.data} />
      <TaskList data={props.data} />
    </div>
  );
};

export default EmployeeDashboard;
