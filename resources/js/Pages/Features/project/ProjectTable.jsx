import Table from "@/ui/Table";
import React from "react";
import styled from "styled-components";
import LinkBtn from "@/ui/LinkBtn";
import ProgressBar from "@/ui/ProgressBar";
import Row from "@/ui/Row";

const Center = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 3rem 1rem;
`;

const StatusBadge = styled.span`
    padding: 0.2rem 0.8rem;
    border-radius: 50px;
    font-size: 1.2rem;
    font-weight: 500;
    display: inline-block;

    ${({ status }) => {
        switch (status?.toLowerCase()) {
            case "completed":
                return `
                    background-color: var(--color-success-100);
                    color: var(--color-success-700);
                `;
            case "on track":
                return `
                    background-color: var(--color-brand-100);
                    color: var(--color-brand-700);
                `;
            case "in progress":
                return `
                    background-color: var(--color-blue-light-100);
                    color: var(--color-blue-light-700);
                `;
            case "behind schedule":
                return `
                    background-color: var(--color-warning-100);
                    color: var(--color-warning-700);
                `;
            case "critical - needs attention":
                return `
                    background-color: var(--color-error-100);
                    color: var(--color-error-700);
                `;
            case "not started":
                return `
                    background-color: var(--color-grey-100);
                    color: var(--color-grey-700);
                `;
            default:
                return `
                    background-color: var(--color-grey-100);
                    color: var(--color-grey-700);
                `;
        }
    }}
`;

// Format date function
const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "Invalid Date";
    return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
};

// Function to get status from progress
const getStatusFromProgress = (startDate, dueDate) => {
    if (!startDate || !dueDate) return "No dates set";

    const start = new Date(startDate);
    const due = new Date(dueDate);
    const now = new Date();

    if (isNaN(start.getTime()) || isNaN(due.getTime())) return "Invalid dates";
    if (now > due) return "Completed";
    if (now < start) return "Not started";

    const totalDuration = due.getTime() - start.getTime();
    const elapsed = now.getTime() - start.getTime();
    const progress = (elapsed / totalDuration) * 100;

    if (progress >= 75) return "On track";
    if (progress >= 50) return "In progress";
    if (progress >= 25) return "Behind schedule";
    return "Critical - Needs attention";
};

export default function ProjectTable({ projects }) {
    const { id, name, task, type, priority, duration, start_date, due_date } =
        projects;
    const status = getStatusFromProgress(start_date, due_date);

    return (
        <div>
            <Row type="horizontal">
                <Table columns="0.5fr 1.5fr 1.5fr 1.5fr 1fr 1fr 1.5fr 1.5fr 1.5fr 1.5fr">
                    <Table.Header>
                        <div>ID</div>
                        <div>Name</div>
                        <div>Task</div>
                        <div>Type</div>
                        <div>Priority</div>
                        <div>Duration</div>
                        <div>Start Date</div>
                        <div>Due Date</div>
                        <div>Status</div>
                        <div>Action</div>
                    </Table.Header>

                    <Table.Row key={id}>
                        <div>#{id}</div>
                        <div>
                            <strong>{name}</strong>
                        </div>
                        <div>{task || "N/A"}</div>
                        <div>{type || "N/A"}</div>
                        <div>{priority || "N/A"}</div>
                        <div>{duration || "N/A"}</div>
                        <div>{formatDate(start_date)}</div>
                        <div>{formatDate(due_date)}</div>
                        <div>
                            <StatusBadge status={status}>{status}</StatusBadge>
                        </div>
                        <div>
                            <LinkBtn
                                size="small"
                                href={route("project.edit", id)}
                            >
                                Edit
                            </LinkBtn>
                        </div>
                    </Table.Row>
                </Table>
            </Row>
        </div>
    );
}
