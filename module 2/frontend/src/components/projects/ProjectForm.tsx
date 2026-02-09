import React, { useState } from 'react';
import type { ProjectStatus } from '../ui/StatusBadge';
import { Plus, Trash2, CheckCircle2, Circle } from 'lucide-react';
import type { Project, Milestone } from './ProjectCard';

export interface ProjectFormData {
    name: string;
    description: string;
    startDate: string;
    endDate: string;
    template: string;
    status: ProjectStatus;
    milestones: Milestone[];
}

interface ProjectFormProps {
    onSubmit: (data: ProjectFormData) => void;
    onCancel: () => void;
    canCreate: boolean;
    initialData?: Project;
}

const TEMPLATES = ['Standard Agile', 'Waterfall', 'Kanban Board', 'Quick Launch'];

export const ProjectForm: React.FC<ProjectFormProps> = ({ onSubmit, onCancel, canCreate, initialData }) => {
    const [formData, setFormData] = useState<ProjectFormData>({
        name: initialData?.name || '',
        description: initialData?.description || '',
        startDate: initialData?.startDate || '',
        endDate: initialData?.endDate || '',
        template: initialData?.template || TEMPLATES[0],
        status: initialData?.status || 'Active',
        milestones: initialData?.milestones || [],
    });

    const [newMilestone, setNewMilestone] = useState('');

    if (!canCreate) {
        return (
            <div className="p-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-300">
                <p className="text-slate-500">You do not have permission to create projects.</p>
            </div>
        );
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    const addMilestone = () => {
        if (!newMilestone.trim()) return;
        const milestone: Milestone = {
            id: Math.random().toString(36).substr(2, 9),
            title: newMilestone,
            dueDate: formData.endDate,
            status: 'Pending',
        };
        setFormData({
            ...formData,
            milestones: [...formData.milestones, milestone],
        });
        setNewMilestone('');
    };

    const removeMilestone = (id: string) => {
        setFormData({
            ...formData,
            milestones: formData.milestones.filter((m) => m.id !== id),
        });
    };

    const toggleMilestone = (id: string) => {
        setFormData({
            ...formData,
            milestones: formData.milestones.map((m) =>
                m.id === id ? { ...m, status: m.status === 'Completed' ? 'Pending' : 'Completed' } : m
            ),
        });
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-lg border border-slate-200 overflow-y-auto max-h-[90vh]">
            <h2 className="text-xl font-bold text-slate-900 mb-6">
                {initialData ? 'Edit Project' : 'Create New Project'}
            </h2>

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Project Name</label>
                    <input
                        required
                        type="text"
                        className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter project name"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                    <textarea
                        required
                        rows={3}
                        className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Provide a brief description"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Start Date</label>
                        <input
                            required
                            type="date"
                            className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            value={formData.startDate}
                            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">End Date</label>
                        <input
                            required
                            type="date"
                            className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            value={formData.endDate}
                            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Project Template</label>
                    <select
                        className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                        value={formData.template}
                        onChange={(e) => setFormData({ ...formData, template: e.target.value })}
                    >
                        {TEMPLATES.map((t) => (
                            <option key={t} value={t}>
                                {t}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="pt-4 border-t border-slate-100">
                    <label className="block text-sm font-medium text-slate-700 mb-3 text-lg">Project Milestones</label>
                    <div className="flex space-x-2 mb-4">
                        <input
                            type="text"
                            className="flex-1 px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                            placeholder="Add a milestone..."
                            value={newMilestone}
                            onChange={(e) => setNewMilestone(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addMilestone())}
                        />
                        <button
                            type="button"
                            onClick={addMilestone}
                            className="p-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-all"
                        >
                            <Plus className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="space-y-2">
                        {formData.milestones.map((milestone) => (
                            <div key={milestone.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg group">
                                <div className="flex items-center space-x-3">
                                    <button
                                        type="button"
                                        onClick={() => toggleMilestone(milestone.id)}
                                        className="text-slate-400 hover:text-blue-600 transition-colors"
                                    >
                                        {milestone.status === 'Completed' ? (
                                            <CheckCircle2 className="w-5 h-5 text-green-500" />
                                        ) : (
                                            <Circle className="w-5 h-5" />
                                        )}
                                    </button>
                                    <span className={`text-sm ${milestone.status === 'Completed' ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                                        {milestone.title}
                                    </span>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => removeMilestone(milestone.id)}
                                    className="p-1.5 text-slate-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-all"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-8 flex justify-end space-x-3">
                <button
                    type="button"
                    onClick={onCancel}
                    className="px-6 py-2 rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-50 font-medium transition-colors"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 font-medium shadow-md hover:shadow-lg transition-all"
                >
                    {initialData ? 'Save Changes' : 'Create Project'}
                </button>
            </div>
        </form>
    );
};
