import { useState } from "react";
import api from "../api";
import { Plus, AlertCircle } from "lucide-react";
import "../styles/IssueForm.css";

export default function IssueForm({ onAdd }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!title.trim() || !description.trim()) {
            setError("Please fill in all fields");
            return;
        }

        setIsLoading(true);
        try {
            const res = await api.post("/issues", {
                title: title.trim(),
                description: description.trim(),
                status: "OPEN"
            });
            onAdd(res.data);
            setTitle("");
            setDescription("");
        } catch (error) {
            console.error("Error adding issue:", error);
            setError("Failed to add issue. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="issue-form-container">
            <h3 className="form-title">Create New Issue</h3>
            {error && (
                <div className="error-message">
                    <AlertCircle size={16} />
                    <span>{error}</span>
                </div>
            )}
            <form onSubmit={handleSubmit} className="issue-form">
                <div className="form-group">
                    <input
                        type="text"
                        placeholder="Issue title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="form-input"
                        disabled={isLoading}
                    />
                </div>
                <div className="form-group">
                    <textarea
                        placeholder="Describe the issue..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={3}
                        className="form-textarea"
                        disabled={isLoading}
                    />
                </div>
                <button
                    type="submit"
                    className="submit-button"
                    disabled={isLoading}
                >
                    {isLoading ? (
                        "Creating..."
                    ) : (
                        <>
                            <Plus size={16} />
                            Create Issue
                        </>
                    )}
                </button>
            </form>
        </div>
    );
}