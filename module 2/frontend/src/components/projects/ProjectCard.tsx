import React from 'react';
import { Calendar, Trash2, Edit2, CheckCircle2, Circle } from 'lucide-react';
import { StatusBadge } from '../ui/StatusBadge';
import { ConfirmationModal } from '../ui/ConfirmationModal';
import type { ProjectStatus } from '../ui/StatusBadge';

export interface Milestone {
    id: string;
    title: string;
    dueDate: string;
    status: 'Pending' | 'Completed';
}

export interface Project {
    id: string;
    name: string;
    startDate: string;
    endDate: string;
    status: ProjectStatus;
    description: string;
    template?: string;
    milestones: Milestone[];
    ownerId: string;
    ownerName: string;
}

interface ProjectCardProps {
    project: Project;
    canDelete: boolean;
    canEdit: boolean;
    isOwner?: boolean;
    onDelete?: (id: string) => void;
    onEdit?: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, canDelete, canEdit, isOwner, onDelete, onEdit }) => {
    const [isDeleting, setIsDeleting] = React.useState(false);

    const handleDeleteClick = () => {
        setIsDeleting(true);
    };

    const confirmDelete = () => {
        onDelete?.(project.id);
        setIsDeleting(false);
    };

    const cancelDelete = () => {
        setIsDeleting(false);
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-all duration-300 group relative">
            {/* Blue Side Hover Accent */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-center" />

            <div className="p-5">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <div className="flex items-center space-x-2">
                            <h3 className="text-lg font-semibold text-slate-900 line-clamp-1">{project.name}</h3>
                            {isOwner && (
                                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded uppercase tracking-tight">You</span>
                            )}
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">Managed by {project.ownerName}</p>
                    </div>
                    <StatusBadge status={project.status} />
                </div>

                <p className="text-slate-600 text-sm mb-6 line-clamp-2 h-10">
                    {project.description}
                </p>

                <div className="space-y-3">
                    <div className="flex items-center text-slate-500 text-sm">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span>Start: {new Date(project.startDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center text-slate-500 text-sm">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span>End: {new Date(project.endDate).toLocaleDateString()}</span>
                    </div>
                </div>

                {project.milestones && project.milestones.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-slate-50">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Milestones</span>
                            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                                {project.milestones.filter(m => m.status === 'Completed').length}/{project.milestones.length}
                            </span>
                        </div>
                        <div className="space-y-2">
                            {project.milestones.slice(0, 2).map((milestone) => (
                                <div key={milestone.id} className="flex items-center text-xs text-slate-600">
                                    {milestone.status === 'Completed' ? (
                                        <CheckCircle2 className="w-3 h-3 mr-2 text-green-500" />
                                    ) : (
                                        <Circle className="w-3 h-3 mr-2 text-slate-300" />
                                    )}
                                    <span className="truncate">{milestone.title}</span>
                                </div>
                            ))}
                            {project.milestones.length > 2 && (
                                <p className="text-[10px] text-slate-400 italic">+{project.milestones.length - 2} more milestones</p>
                            )}
                        </div>
                    </div>
                )}

                {(canEdit || canDelete) && (
                    <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
                        {canEdit && (
                            <button
                                onClick={() => onEdit?.(project)}
                                className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg transition-colors duration-200 mr-auto"
                            >
                                <Edit2 className="w-4 h-4 mr-1.5" />
                                Edit
                            </button>
                        )}
                        {canDelete && (
                            <button
                                onClick={handleDeleteClick}
                                className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                            >
                                <Trash2 className="w-4 h-4 mr-1.5" />
                                Delete
                            </button>
                        )}
                    </div>
                )}
            </div>

            <ConfirmationModal
                isOpen={isDeleting}
                title="Confirm Deletion"
                message={`Are you sure you want to delete "${project.name}"? This action cannot be undone.`}
                onConfirm={confirmDelete}
                onCancel={cancelDelete}
            />
        </div>
    );
};

