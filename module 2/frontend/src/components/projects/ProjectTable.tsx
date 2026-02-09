import React, { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Trash2, Edit2 } from 'lucide-react';
import { StatusBadge } from '../ui/StatusBadge';
import { ConfirmationModal } from '../ui/ConfirmationModal';
import type { Project } from './ProjectCard';

interface ProjectTableProps {
    projects: Project[];
    canDeleteProject: (project: Project) => boolean;
    canEditProject: (project: Project) => boolean;
    onDelete?: (id: string) => void;
    onEdit?: (project: Project) => void;
}

type SortField = 'name' | 'startDate' | 'endDate' | 'status';
type SortOrder = 'asc' | 'desc';

export const ProjectTable: React.FC<ProjectTableProps> = ({ projects, canDeleteProject, canEditProject, onDelete, onEdit }) => {
    const [sortField, setSortField] = useState<SortField>('name');
    const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
    const [currentPage, setCurrentPage] = useState(1);
    const [deleteId, setDeleteId] = useState<string | null>(null);
    const itemsPerPage = 5;


    const handleSort = (field: SortField) => {
        if (field === sortField) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortOrder('asc');
        }
    };

    const sortedProjects = useMemo(() => {
        return [...projects].sort((a, b) => {
            let comparison = 0;
            if (a[sortField] < b[sortField]) comparison = -1;
            if (a[sortField] > b[sortField]) comparison = 1;
            return sortOrder === 'asc' ? comparison : -comparison;
        });
    }, [projects, sortField, sortOrder]);

    const paginatedProjects = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage;
        return sortedProjects.slice(start, start + itemsPerPage);
    }, [sortedProjects, currentPage]);

    const totalPages = Math.ceil(projects.length / itemsPerPage);

    const SortIcon = ({ field }: { field: SortField }) => {
        if (sortField !== field) return null;
        return sortOrder === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />;
    };

    const handleDeleteClick = (id: string) => {
        setDeleteId(id);
    };

    const confirmDelete = () => {
        if (deleteId) {
            onDelete?.(deleteId);
            setDeleteId(null);
        }
    };

    const cancelDelete = () => {
        setDeleteId(null);
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50 border-b border-slate-200">
                            <th
                                className="px-6 py-4 text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-100 transition-colors"
                                onClick={() => handleSort('name')}
                            >
                                <div className="flex items-center space-x-1">
                                    <span>Project Name</span>
                                    <SortIcon field="name" />
                                </div>
                            </th>
                            <th className="px-6 py-4 text-sm font-semibold text-slate-700">Manager</th>
                            <th
                                className="px-6 py-4 text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-100 transition-colors"
                                onClick={() => handleSort('status')}
                            >
                                <div className="flex items-center space-x-1">
                                    <span>Status</span>
                                    <SortIcon field="status" />
                                </div>
                            </th>
                            <th
                                className="px-6 py-4 text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-100 transition-colors"
                                onClick={() => handleSort('startDate')}
                            >
                                <div className="flex items-center space-x-1">
                                    <span>Start Date</span>
                                    <SortIcon field="startDate" />
                                </div>
                            </th>
                            <th
                                className="px-6 py-4 text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-100 transition-colors"
                                onClick={() => handleSort('endDate')}
                            >
                                <div className="flex items-center space-x-1">
                                    <span>End Date</span>
                                    <SortIcon field="endDate" />
                                </div>
                            </th>
                            <th className="px-6 py-4 text-sm font-semibold text-slate-700">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {paginatedProjects.map((project) => (
                            <tr key={project.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 text-sm text-slate-900 font-medium">{project.name}</td>
                                <td className="px-6 py-4 text-sm text-slate-600 font-medium">{project.ownerName}</td>
                                <td className="px-6 py-4">
                                    <StatusBadge status={project.status} />
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-500">
                                    {new Date(project.startDate).toLocaleDateString()}
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-500">
                                    {new Date(project.endDate).toLocaleDateString()}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center space-x-2">
                                        {canEditProject(project) ? (
                                            <button
                                                onClick={() => onEdit?.(project)}
                                                className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                                                title="Edit Project"
                                            >
                                                <Edit2 className="w-5 h-5" />
                                            </button>
                                        ) : (
                                            <span className="text-[10px] text-slate-400 italic bg-slate-100 px-2 py-1 rounded">No edit access</span>
                                        )}
                                        {canDeleteProject(project) ? (
                                            <button
                                                onClick={() => handleDeleteClick(project.id)}
                                                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                                title="Delete Project"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        ) : (
                                            <span className="text-[10px] text-slate-400 italic bg-slate-100 px-2 py-1 rounded">No delete access</span>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
                <p className="text-sm text-slate-600">
                    Showing <span className="font-semibold">{(currentPage - 1) * itemsPerPage + 1}</span> to{' '}
                    <span className="font-semibold">{Math.min(currentPage * itemsPerPage, projects.length)}</span> of{' '}
                    <span className="font-semibold">{projects.length}</span> projects
                </p>
                <div className="flex items-center space-x-2">
                    <button
                        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                        disabled={currentPage === 1}
                        className="p-2 rounded-lg border border-slate-300 text-slate-600 hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                        onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                        disabled={currentPage === totalPages}
                        className="p-2 rounded-lg border border-slate-300 text-slate-600 hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>
            </div>

            <ConfirmationModal
                isOpen={!!deleteId}
                title="Confirm Deletion"
                message="Are you sure you want to delete this project? This action cannot be undone."
                onConfirm={confirmDelete}
                onCancel={cancelDelete}
            />
        </div>
    );
};

