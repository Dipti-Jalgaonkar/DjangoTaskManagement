import React from "react";
import "./TaskDetail.css";

const TaskDetail = (task) => {
    console.log(task);
    return (
        <div className="detail-item">
            <div className="detail-icon">{task.tasks.icon}</div>
            <div className="detail-info">
                <div className="detail-status">{task.tasks.title}</div>
                <div className="detail-task-count">{task.tasks.count}</div>
            </div>
        </div>
    );
};

export default TaskDetail;
