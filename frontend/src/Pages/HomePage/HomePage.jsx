import "./HomePage.css";
import React from "react";
import { useState, useEffect } from "react";
import { getCount, getTasks } from "../../services/taskService";
import TaskDetail from "../../Components/TaskDetail/TaskDetail";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
    const navigate = useNavigate();
    const [tasks, setTasks] = useState([]);
    const [count, setCount] = useState({
        total_tasks: 0,
        completed_tasks: 0,
        pending_tasks: 0,
    });

    const fetchTasks = async () => {
        try {
            const data = await getTasks();
            setTasks(data?.data);
            console.log(data, "This is the tasks reesponse");
            console.log(tasks);
        } catch (err) {
            console.log(err);
        }
    };

    const fetchCount = async () => {
        try {
            const counts = await getCount();
            setCount(counts.data);
            console.log(counts.data, count, "count");
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchTasks();
        fetchCount();
        console.log(tasks);
        console.log(tasks);
    }, []);

    const taskDetails = [
        { title: "Total Tasks", count: count.total_tasks, icon: "📋" },
        {
            title: "Completed Tasks",
            count: count.completed_tasks,
            icon: "✅",
        },
        { title: "Pending Tasks", count: count.pending_tasks, icon: "⏳" },
    ];

    return (
        <>
            <nav className="navbar">
                <div className="navbar-title">Taskwell.</div>
                <div className="navbar-createtask-btn">
                    <button
                        className="create-btn"
                        onClick={() => navigate("/createTask")}
                    >
                        + New task
                    </button>
                </div>
            </nav>

            <section className="homepage-layout">
                <div className="homepage-task-details">
                    <div className="detail-motivation">
                        <div className="detail-motivation-text">
                            <span className="detail-motivation1">
                                YOUR TASK HUB
                            </span>
                            <span className="detail-motivation2">
                                Let's get things done.
                            </span>
                            <span className="detail-motivation3">
                                Plan your work and see what's coming up.
                            </span>
                        </div>
                        <div className="detail-motivation-image"></div>
                    </div>

                    <div className="detail-container">
                        {taskDetails.map((task) => (
                            <TaskDetail key={task.title} tasks={task} />
                        ))}
                    </div>
                </div>
                <div className="homepage-task-list"></div>
            </section>
        </>
    );
};

export default HomePage;
