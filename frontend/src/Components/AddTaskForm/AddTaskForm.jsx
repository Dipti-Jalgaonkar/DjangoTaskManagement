import React, { useState } from "react";
import { createTask } from "../../services/taskService";
import "./AddTaskForm.css";

const AddTaskForm = ({ onSubmit }) => {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        priority: "Medium",
    });

    const handleChange = (e) => {
        console.log(e, "form handle change");
        const { name, value } = e.target;
        console.log(name, value);

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            console.log("inside the submit");

            response = await createTask(formData);
            console.log(response);

            setFormData({
                title: "",
                description: "",
                priority: "Medium",
            });
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <h2>Create New Task</h2>

            <div className="form-group">
                <label htmlFor="title">Task Name</label>
                <input
                    type="text"
                    id="title"
                    name="title"
                    placeholder="Enter task name"
                    value={formData.title}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea
                    id="description"
                    name="description"
                    placeholder="Enter task description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="priority">Priority</label>
                <select
                    id="priority"
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>
            </div>

            <button type="submit">Create Task</button>
        </form>
    );
};

export default AddTaskForm;
