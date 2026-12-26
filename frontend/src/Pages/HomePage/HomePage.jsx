import "./HomePage.css";
import React from "react";
import { useState, useEffect } from "react";
import { getTasks } from "../../services/taskService";
import TaskDetail from "../../Components/TaskDetail/TaskDetail";

const HomePage = () => {
    const [tasks, setTasks] = useState([]);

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

    useEffect(() => {
        fetchTasks();
        console.log(tasks);
    }, []);

    return (
        <>
            <nav className="navbar">
                <div className="navbar-title">Taskwell.</div>
                <div className="navbar-createtask-btn">
                    <button className="create-btn">+ New task</button>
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
                        <TaskDetail />
                    </div>
                </div>
                <div className="homepage-task-list"></div>
            </section>
        </>
    );
};

export default HomePage;
