import { useState } from "react";
import api from "../api";
import {
    AlertCircle,
    Clock,
    CheckCircle,
    Edit3,
    MoreVertical,
    Loader
} from "lucide-react";
import "../styles/IssueItem.css";

export default function IssueItem({ issue, onUpdate }) {
    const [isUpdating, setIsUpdating] = useState(false);
    const [showActions, setShowActions] = useState(false);

    const getStatusIcon = (status) => {
        switch (status) {
            case "OPEN":
                return <AlertCircle className="status-icon open" />;
            case "IN_PROGRESS":
                return <Clock className="status-icon in-progress" />;
            case "RESOLVED":
                return <CheckCircle className="status-icon resolved" />;
            default:
                return <AlertCircle className="status-icon" />;
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "OPEN":
                return "status-open";
            case "IN_PROGRESS":
                return "status-in-progress";
            case "RESOLVED":
                return "status-resolved";
            default:
                return "";
        }
    };

    const updateStatus = async (status) => {
        setIsUpdating(true);
        try {
            const res = await api.put(`/issues/${issue.id}/status?status=${status}`);
            onUpdate(res.data);
            setShowActions(false);
        } catch (error) {
            console.error("Error updating status:", error);
        } finally {
            setIsUpdating(false);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString();
    };

    return (
        <div className="issue-card">
            <div className="issue-header">
                <div className="issue-title-section">
                    {getStatusIcon(issue.status)}
                    <h3 className="issue-title">{issue.title}</h3>
                </div>
                <div className="issue-actions">
                    <button
                        className="action-button"
                        onClick={() => setShowActions(!showActions)}
                    >
                        <MoreVertical size={16} />
                    </button>
                    {showActions && (
                        <div className="action-menu">
                            <button
                                onClick={() => updateStatus("IN_PROGRESS")}
                                disabled={isUpdating}
                                className="action-menu-item"
                            >
                                <Clock size={14} />
                                Mark as In Progress
                            </button>
                            <button
                                onClick={() => updateStatus("RESOLVED")}
                                disabled={isUpdating}
                                className="action-menu-item"
                            >
                                <CheckCircle size={14} />
                                Mark as Resolved
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <p className="issue-description">{issue.description}</p>

            <div className="issue-footer">
                <span className={`status-badge ${getStatusColor(issue.status)}`}>
                    {issue.status.replace("_", " ")}
                </span>
                {isUpdating && <Loader className="loading-spinner" size={14} />}
                <span className="issue-date">
                    Created: {formatDate(issue.createdAt || new Date().toISOString())}
                </span>
            </div>
        </div>
    );
}