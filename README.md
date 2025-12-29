# 📝 Task Tracker (React + Tailwind)

A modern **Task Tracker** built using **React.js and Tailwind CSS** that allows users to create, manage, and track tasks efficiently.  
The application supports real-time task updates, progress tracking, and clean UI/UX with proper state synchronization across components.

---

## 🚀 Live Preview & Source Code

-   🔗 **Live Demo:** https://your-live-link-here.vercel.app
-   💻 **Source Code:** https://github.com/rupeshchy10/task_tracker_using_react_and_tailwind.git

---

## 📸 Project Screenshots

![Task Tracker](public/Task_Tracker.png)
![Task Tracker Form](public/Task_Tracker_Form.png)

## ✨ Features

-   ✅ Add, edit, and delete tasks
-   ⏳ Task status management (Pending, Done, Missed)
-   📅 Due date & time support
-   📊 Task progress tracking (Total, Done, Completion %)
-   🔄 Auto UI synchronization across components
-   🔍 Search, sort, and filter tasks
-   ⚡ Optimistic UI updates for better performance
-   🧠 Loading state handling (`Loading...`)

---

## ⚠️ Limitations

-   ❌ **No responsive design** – The UI is optimized for desktop screens only.
-   ❌ **Missed status does not update instantly** – Tasks that pass the due date and time require a 20 seconds time interval to show "Missed".

---

## 🔐 Environment Variables

This project uses environment variables to protect API endpoints.

Create a `.env` file in the root directory:

```env
VITE_API_URL=your_mockapi_endpoint_here
```

## 🧩 Tech Stack

-   **Frontend:** React.js, JavaScript
-   **Styling:** Tailwind CSS
-   **Icons:** React Icons
-   **Backend (Mock):** MockAPI.io
-   **Deployment:** Vercel

---

## 🛠 Backend – MockAPI.io

This project uses **mockapi.io** as a mock backend to simulate real REST APIs.

### Why MockAPI?

-   No backend setup required
-   Supports full CRUD operations
-   Ideal for frontend-focused projects and learning

## 🧠 Key Learnings

-   State lifting and single source of truth
-   Component synchronization without page refresh
-   Optimistic UI updates
-   Clean separation of logic and UI
-   Real-world CRUD operations using mockapi.io

---

## 👤 Author

**Rupesh Choudhary**  
Frontend Developer | React.js + Tailwind CSS

-   GitHub: https://github.com/rupeshchy10
-   LinkedIn: https://www.linkedin.com/in/rupeshchy10/
