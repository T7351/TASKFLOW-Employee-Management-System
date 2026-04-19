const Employees = [
  {
    id: 1,
    email: "employee1@example.com",
    password: "123",
    username: "rahul_sharma",
    tasks: [
      {
        id: 1,
        status: "new",
        taskTitle: "Design Login Page",
        taskDescription: "Create responsive login UI",
        taskDate: "2026-04-20",
        category: "Design"
      },
      {
        id: 2,
        status: "active",
        taskTitle: "Fix Navbar",
        taskDescription: "Resolve alignment issue",
        taskDate: "2026-04-18",
        category: "Development"
      },
      {
        id: 3,
        status: "completed",
        taskTitle: "Testing",
        taskDescription: "Test the latest build for bugs",
        taskDate: "2026-04-15",
        category: "QA"
      }
    ]
  },

  {
    id: 2,
    email: "employee2@example.com",
    password: "123",
    username: "priya_verma",
    tasks: [
      {
        id: 4,
        status: "new",
        taskTitle: "API Integration",
        taskDescription: "Connect frontend with backend",
        taskDate: "2026-04-22",
        category: "Development"
      },
      {
        id: 5,
        status: "completed",
        taskTitle: "Form Validation",
        taskDescription: "Add validation to forms",
        taskDate: "2026-04-19",
        category: "Development"
      },
      {
        id: 6,
        status: "failed",
        taskTitle: "Optimize Images",
        taskDescription: "Reduce image size",
        taskDate: "2026-04-16",
        category: "Performance"
      }
    ]
  },

  {
    id: 3,
    email: "employee3@example.com",
    password: "123",
    username: "amit_kumar",
    tasks: [
      {
        id: 7,
        status: "active",
        taskTitle: "Write Unit Tests",
        taskDescription: "Test components properly",
        taskDate: "2026-04-21",
        category: "Testing"
      },
      {
        id: 8,
        status: "failed",
        taskTitle: "Fix Crash",
        taskDescription: "Resolve app crash issue",
        taskDate: "2026-04-14",
        category: "Bug Fix"
      }
    ]
  },

  {
    id: 4,
    email: "employee4@example.com",
    password: "123",
    username: "neha_gupta",
    tasks: [
      {
        id: 9,
        status: "new",
        taskTitle: "Create Dashboard UI",
        taskDescription: "Design main dashboard layout",
        taskDate: "2026-04-21",
        category: "Design"
      },
      {
        id: 10,
        status: "completed",
        taskTitle: "Fix Footer",
        taskDescription: "Resolve footer responsiveness",
        taskDate: "2026-04-15",
        category: "Development"
      },
      {
        id: 11,
        status: "failed",
        taskTitle: "Bug in Modal",
        taskDescription: "Modal not closing properly",
        taskDate: "2026-04-14",
        category: "Bug Fix"
      },
      {
        id: 12,
        status: "active",
        taskTitle: "User Profile Page",
        taskDescription: "Build profile UI",
        taskDate: "2026-04-22",
        category: "Development"
      }
    ]
  },

  {
    id: 5,
    email: "employee5@example.com",
    password: "123",
    username: "rohit_singh",
    tasks: [
      {
        id: 13,
        status: "active",
        taskTitle: "User Profile Page",
        taskDescription: "Build profile UI",
        taskDate: "2026-04-22",
        category: "Development"
      },
      {
        id: 14,
        status: "completed",
        taskTitle: "Sidebar Design",
        taskDescription: "Design sidebar menu",
        taskDate: "2026-04-16",
        category: "Design"
      },
      {
        id: 15,
        status: "failed",
        taskTitle: "Login Error",
        taskDescription: "Fix login validation issue",
        taskDate: "2026-04-13",
        category: "Bug"
      }
    ]
  },

  {
    id: 6,
    email: "employee6@example.com",
    password: "123",
    username: "anjali_mehta",
    tasks: [
      {
        id: 16,
        status: "active",
        taskTitle: "API Testing",
        taskDescription: "Test all endpoints",
        taskDate: "2026-04-23",
        category: "QA"
      },
      {
        id: 17,
        status: "completed",
        taskTitle: "Fix UI Lag",
        taskDescription: "Optimize rendering",
        taskDate: "2026-04-17",
        category: "Performance"
      },
      {
        id: 18,
        status: "failed",
        taskTitle: "Broken Link",
        taskDescription: "Fix navigation link",
        taskDate: "2026-04-12",
        category: "Bug"
      }
    ]
  }
];

const Admin = [
    {
        id: 101,
        username: "Tushar_Raghuvanshi",
        email: "admin@example.com",
        password: "123"
    }
];

export const setLocalStorage = () => {
  if (!localStorage.getItem('Employees')) {
    localStorage.setItem('Employees', JSON.stringify(Employees))
  }

  if (!localStorage.getItem('Admin')) {
    localStorage.setItem('Admin', JSON.stringify(Admin))
  }
}

export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem('Employees'))
    const admin = JSON.parse(localStorage.getItem('Admin'))

    return { employees, admin }
}