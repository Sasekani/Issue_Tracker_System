import { useState, useEffect } from "react";
import api from "../api";
import IssueForm from "./IssueForm";
import IssueItem from "./IssueItem";
import { Filter, RefreshCw, AlertTriangle } from "lucide-react";
import "../styles/IssueList.css";

export default function IssueList() {
    const [issues, setIssues] = useState([]);
    const [filteredIssues, setFilteredIssues] = useState([]);
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchIssues = async () => {
        setIsLoading(true);
        setError("");
        try {
            const res = await api.get("/issues");
            setIssues(res.data);
            setFilteredIssues(res.data);
        } catch (error) {
            console.error("Error fetching issues:", error);
            setError("Failed to load issues. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchIssues();
    }, []);

    useEffect(() => {
        if (statusFilter === "ALL") {
            setFilteredIssues(issues);
        } else {
            setFilteredIssues(issues.filter(issue => issue.status === statusFilter));
        }
    }, [statusFilter, issues]);

    const handleAdd = (issue) => {
        setIssues(prev => [issue, ...prev]);
        setFilteredIssues(prev => [issue, ...prev]);
    };

    const handleUpdate = (updated) => {
        setIssues(prev => prev.map(i => (i.id === updated.id ? updated : i)));
        setFilteredIssues(prev => prev.map(i => (i.id === updated.id ? updated : i)));
    };

    const getStats = () => {
        return {
            total: issues.length,
            open: issues.filter(i => i.status === "OPEN").length,
            inProgress: issues.filter(i => i.status === "IN_PROGRESS").length,
            resolved: issues.filter(i => i.status === "RESOLVED").length
        };
    };

    const stats = getStats();

    return (
        <div className="issue-tracker">
            <header className="tracker-header">
                <div className="header-content">
                    <h1>🚀 Issue Tracker</h1>
                    <p>Manage and track your project issues</p>
                </div>
                <div className="header-stats">
                    <div className="stat">
                        <span className="stat-number">{stats.total}</span>
                        <span className="stat-label">Total</span>
                    </div>
                    <div className="stat open">
                        <span className="stat-number">{stats.open}</span>
                        <span className="stat-label">Open</span>
                    </div>
                    <div className="stat in-progress">
                        <span className="stat-number">{stats.inProgress}</span>
                        <span className="stat-label">In Progress</span>
                    </div>
                    <div className="stat resolved">
                        <span className="stat-number">{stats.resolved}</span>
                        <span className="stat-label">Resolved</span>
                    </div>
                </div>
            </header>

            <div className="tracker-content">
                <div className="sidebar">
                    <IssueForm onAdd={handleAdd} />
                </div>

                <div className="main-content">
                    <div className="issues-header">
                        <div className="filter-section">
                            <Filter size={18} />
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="filter-select"
                            >
                                <option value="ALL">All Issues</option>
                                <option value="OPEN">Open</option>
                                <option value="IN_PROGRESS">In Progress</option>
                                <option value="RESOLVED">Resolved</option>
                            </select>
                        </div>
                        <button onClick={fetchIssues} className="refresh-button">
                            <RefreshCw size={16} />
                            Refresh
                        </button>
                    </div>

                    {isLoading ? (
                        <div className="loading-state">
                            <RefreshCw className="spinner" size={32} />
                            <p>Loading issues...</p>
                        </div>
                    ) : error ? (
                        <div className="error-state">
                            <AlertTriangle size={32} />
                            <p>{error}</p>
                            <button onClick={fetchIssues} className="retry-button">
                                Try Again
                            </button>
                        </div>
                    ) : filteredIssues.length === 0 ? (
                        <div className="empty-state">
                            <p>No issues found</p>
                            <small>
                                {statusFilter !== "ALL"
                                    ? `Try changing your filter settings`
                                    : `Create your first issue to get started`
                                }
                            </small>
                        </div>
                    ) : (
                        <div className="issues-grid">
                            {filteredIssues.map((issue) => (
                                <IssueItem key={issue.id} issue={issue} onUpdate={handleUpdate} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}