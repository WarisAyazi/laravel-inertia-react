import React from "react";
import styled, { keyframes } from "styled-components";

// Beautiful animated sheen effect
const shimmer = keyframes`
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
`;

const ProgressWrapper = styled.div`
    width: 100%;
    font-family:
        -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
`;

const ProgressLabel = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.85rem;
    color: var(--color-grey-600, #555);
    margin-bottom: 0.5rem;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.5px;
`;

const ProgressPercentage = styled.span`
    font-weight: 700;
    font-size: 0.9rem;
    color: ${({ color }) => color};
    background-color: ${({ color }) =>
        `${color}15`}; /* Transparent background tag */
    padding: 2px 8px;
    border-radius: 20px;
    transition: all 0.3s ease;
`;

const ProgressContainer = styled.div`
    width: 100%;
    background-color: var(--color-grey-100, #f1f3f5);
    border-radius: 50px;
    position: relative;
    overflow: hidden;
    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.06);
`;

const ProgressFill = styled.div`
    height: 100%;
    border-radius: 50px;
    transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1); /* Smoother bounce transition */
    background-color: ${({ color }) => color};
    width: ${({ progress }) => Math.min(Math.max(progress, 0), 100)}%;
    position: relative;
    overflow: hidden;

    /* The gloss/shine layout layer */
    &::after {
        content: "";
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
        background: linear-gradient(
            90deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.25) 50%,
            rgba(255, 255, 255, 0) 100%
        );
        animation: ${shimmer} 2.5s infinite linear;
    }
`;

const TooltipText = styled.div`
    font-size: 0.8rem;
    font-weight: 500;
    color: var(--color-grey-500, #777);
    margin-top: 0.4rem;
    display: flex;
    align-items: center;
    gap: 4px;
`;

// Helper function to calculate progress
const calculateProgress = (startDate, dueDate) => {
    if (!startDate || !dueDate) return 0;

    const start = new Date(startDate);
    const due = new Date(dueDate);
    const now = new Date();

    if (isNaN(start.getTime()) || isNaN(due.getTime())) return 0;
    if (now > due) return 100;
    if (now < start) return 0;

    const totalDuration = due.getTime() - start.getTime();
    const elapsed = now.getTime() - start.getTime();

    return Math.min(Math.max((elapsed / totalDuration) * 100, 0), 100);
};

// Beautiful fallback modern color palette
const getProgressColor = (progress) => {
    if (progress >= 100) return "var(--color-brand-800, #10b981)"; // Emerald Green
    if (progress >= 75) return "var(--color-blue-700, #3b82f6)"; // Electric Blue
    if (progress >= 50) return "var(--color-yellow-700, #f59e0b)"; // Amber Yellow
    if (progress >= 25) return "var(--color-orange-700, #f97316)"; // Deep Orange
    return "var(--color-red-800, #ef4444)"; // Rose Red
};

const getProgressStatus = (progress, startDate, dueDate) => {
    const now = new Date();
    const due = new Date(dueDate);

    if (!startDate || !dueDate) return "No dates set";
    if (isNaN(new Date(startDate).getTime()) || isNaN(due.getTime()))
        return "Invalid dates";
    if (now > due) return "Completed";
    if (now < new Date(startDate)) return "Not started";
    if (progress >= 75) return "On track";
    if (progress >= 50) return "In progress";
    if (progress >= 25) return "Behind schedule";
    return "Critical - Needs attention";
};

function ProgressBar({
    startDate,
    dueDate,
    showLabel = true,
    showTooltip = true,
    height = "10px", // Marginally thicker for better visibility of gloss effect
    minWidth = "120px",
    className,
}) {
    const progress = calculateProgress(startDate, dueDate);
    const color = getProgressColor(progress);
    const status = getProgressStatus(progress, startDate, dueDate);

    return (
        <ProgressWrapper className={className}>
            {showLabel && (
                <ProgressLabel>
                    <span>Progress</span>
                    <ProgressPercentage color={color}>
                        {Math.round(progress)}%
                    </ProgressPercentage>
                </ProgressLabel>
            )}
            <ProgressContainer style={{ height, minWidth }}>
                <ProgressFill progress={progress} color={color} />
            </ProgressContainer>
            {showTooltip && (
                <TooltipText>
                    <span>{status}</span> {progress >= 100 && "🎉"}
                </TooltipText>
            )}
        </ProgressWrapper>
    );
}

export default ProgressBar;
