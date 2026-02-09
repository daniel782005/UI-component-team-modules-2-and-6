import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export type ProjectStatus = 'Active' | 'On Hold' | 'Completed';

interface StatusBadgeProps {
    status: ProjectStatus;
    className?: string;
}

const statusStyles: Record<ProjectStatus, string> = {
    Active: 'bg-green-100 text-green-800 border-green-200',
    'On Hold': 'bg-yellow-100 text-yellow-800 border-yellow-200',
    Completed: 'bg-blue-100 text-blue-800 border-blue-200',
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className }) => {
    return (
        <span
            className={cn(
                'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
                statusStyles[status],
                className
            )}
        >
            {status}
        </span>
    );
};
