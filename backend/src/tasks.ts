
// ==========================================
// 1. TASK INTERFACE
// ==========================================

interface Task {
    id: number;
    title: string;
    description?: string;
    status: "todo" | "in progress" | "done";
}

// ==========================================
// 2. FIVE TALENTBRIDGE APPLICATION TASKS
// ==========================================

const tasks: Task[] = [
    {
        id: 1,
        title: "Prepare CV",
        description: "Create and update my CV for the internship application.",
        status: "done"
    },
    {
        id: 2,
        title: "Update GitHub Portfolio",
        description: "Add my latest software development projects to GitHub.",
        status: "done"
    },
    {
        id: 3,
        title: "Write Cover Letter",
        description: "Write a cover letter explaining my skills and interest.",
        status: "in progress"
    },
    {
        id: 4,
        title: "Review Internship Requirements",
        description: "Check the required skills and application deadline.",
        status: "todo"
    },
    {
        id: 5,
        title: "Submit Internship Application",
        description: "Complete and submit the internship application.",
        status: "todo"
    }
];

// ==========================================
// 3. FUNCTION TO GET COMPLETED TASKS
// ==========================================

function getCompletedTasks(taskList: Task[]): Task[] {
    return taskList.filter(task => task.status === "done");
}

// ==========================================
// 4. TEST THE FUNCTION
// ==========================================

const completedTasks = getCompletedTasks(tasks);

console.log("All Tasks:", tasks);

console.log("Completed Tasks:", completedTasks);
