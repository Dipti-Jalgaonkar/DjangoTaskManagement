import "./HomePage.css";
import React from "react";
import { useState, useEffect } from "react";
import { getTasks } from "../../services/taskService";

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
            <div>
                <h1>My Tasks</h1>
                {tasks &&
                    tasks.map((task) => (
                        <div>
                            <p>{task.title}</p>
                            <p>{task.description}</p>
                            <p>
                                Status:{" "}
                                {task.completed ? "Completed" : "Pending"}
                            </p>
                        </div>
                    ))}
            </div>
        </>
    );
};

export default HomePage;
