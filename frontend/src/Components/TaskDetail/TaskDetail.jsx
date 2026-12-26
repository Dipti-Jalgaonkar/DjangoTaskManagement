import React from "react";
import "./TaskDetail.css";

const TaskDetail = () => {
    return (
        <div className="detail-item">
            <div className="detail-icon">✅</div>
            <div className="detail-info">
                <div className="detail-status">Total Task</div>
                <div className="detail-task-count"> 8</div>
            </div>
        </div>
    );
};

export default TaskDetail;
