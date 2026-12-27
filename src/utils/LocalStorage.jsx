export const initialData = [
  {
    id: 1,
    firstName: "Amit",
    email: "employee1@example.com",
    password: "123",
    role: "employee",
    tasks: [
      {
        title: "Prepare Sales Report",
        description: "Compile weekly sales data.",
        date: "2025-09-20",
        category: "Reports",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Update Client Records",
        description: "Update client details in CRM.",
        date: "2025-09-21",
        category: "CRM",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Team Meeting",
        description: "Weekly alignment meeting.",
        date: "2025-09-22",
        category: "Meetings",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ],
    taskSummary: { active: 2, newTask: 1, completed: 1, failed: 0 }
  },
  {
    id: 2,
    firstName: "Priya",
    email: "employee2@example.com",
    password: "123",
    role: "employee",
    tasks: [
      {
        title: "Client Follow-up",
        description: "Call clients to follow up on feedback.",
        date: "2025-09-23",
        category: "CRM",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Prepare Presentation",
        description: "Create slides for team meeting.",
        date: "2025-09-24",
        category: "Meetings",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ],
    taskSummary: { active: 2, newTask: 1, completed: 0, failed: 0 }
  },
  {
    id: 3,
    firstName: "Rohit",
    email: "employee3@example.com",
    password: "123",
    role: "employee",
    tasks: [
      {
        title: "Update Project Plan",
        description: "Update milestones and deadlines.",
        date: "2025-09-22",
        category: "Project",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Code Review",
        description: "Review code submitted by teammates.",
        date: "2025-09-23",
        category: "Development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ],
    taskSummary: { active: 1, newTask: 0, completed: 1, failed: 0 }
  },
  {
    id: 4,
    firstName: "Neha",
    email: "employee4@example.com",
    password: "123",
    role: "employee",
    tasks: [
      {
        title: "Design Mockups",
        description: "Create UI mockups for new module.",
        date: "2025-09-21",
        category: "Design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Team Meeting",
        description: "Discuss design updates with team.",
        date: "2025-09-22",
        category: "Meetings",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ],
    taskSummary: { active: 2, newTask: 1, completed: 0, failed: 0 }
  },
  {
    id: 5,
    firstName: "Kiran",
    email: "employee5@example.com",
    password: "123",
    role: "employee",
    tasks: [
      {
        title: "Server Maintenance",
        description: "Check server logs and fix issues.",
        date: "2025-09-20",
        category: "IT",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Deploy Update",
        description: "Deploy new build to production.",
        date: "2025-09-21",
        category: "Development",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ],
    taskSummary: { active: 2, newTask: 1, completed: 0, failed: 0 }
  },
  {
    id: 6,
    firstName: "Suresh",
    email: "admin@me.com",
    password: "123",
    role: "admin"
  }
];

// Utility functions remain unchanged
export const setLocalStorage = (employees = [], admin = {}, loggedInUser = null) => {
  localStorage.setItem('employees', JSON.stringify(employees));
  localStorage.setItem('admin', JSON.stringify(admin));
  localStorage.setItem('loggedInUser', JSON.stringify(loggedInUser));
};

export const getLocalStorage = () => {
  let employees, admin, loggedInUser;
  try {
    employees = JSON.parse(localStorage.getItem('employees'));
    if (!employees || employees.length === 0) {
      employees = initialData.filter(u => u.role === 'employee');
      localStorage.setItem('employees', JSON.stringify(employees));
    }
  } catch (e) {
    employees = initialData.filter(u => u.role === 'employee');
    localStorage.setItem('employees', JSON.stringify(employees));
  }
  try {
    admin = JSON.parse(localStorage.getItem('admin'));
    if (!admin || Object.keys(admin).length === 0) {
      admin = initialData.find(u => u.role === 'admin') || {};
      localStorage.setItem('admin', JSON.stringify(admin));
    }
  } catch (e) {
    admin = initialData.find(u => u.role === 'admin') || {};
    localStorage.setItem('admin', JSON.stringify(admin));
  }
  try {
    loggedInUser = JSON.parse(localStorage.getItem('loggedInUser')) || null;
  } catch (e) {
    loggedInUser = null;
  }
  return { employees, admin, loggedInUser };
};
