import { useState, useCallback, useMemo } from 'react';
import type { Project } from '../components/projects/ProjectCard';

export type UserRole = 'Admin' | 'Project Manager' | 'User';

interface UseRoleReturn {
    role: UserRole;
    userId: string;
    setRole: (role: UserRole) => void;
    canCreateProject: boolean;
    canEditProject: (project: Project) => boolean;
    canDeleteProject: (project: Project) => boolean;
    isAdmin: boolean;
    isProjectManager: boolean;
}

export const useRole = (initialRole: UserRole = 'User'): UseRoleReturn => {
    const [role, setRole] = useState<UserRole>(initialRole);

    // Simulated user IDs for demo purposes
    const userId = useMemo(() => {
        switch (role) {
            case 'Admin': return 'admin-1';
            case 'Project Manager': return 'pm-1';
            case 'User': return 'user-1';
            default: return 'guest';
        }
    }, [role]);

    const isAdmin = role === 'Admin';
    const isProjectManager = role === 'Project Manager';

    const canCreateProject = isAdmin || isProjectManager;

    const canEditProject = useCallback((project: Project) => {
        if (isAdmin) return true;
        if (isProjectManager) return project.ownerId === userId;
        return false;
    }, [isAdmin, isProjectManager, userId]);

    const canDeleteProject = useCallback((project: Project) => {
        if (isAdmin) return true;
        if (isProjectManager) return project.ownerId === userId;
        return false;
    }, [isAdmin, isProjectManager, userId]);

    const updateRole = useCallback((newRole: UserRole) => {
        setRole(newRole);
    }, []);

    return {
        role,
        userId,
        setRole: updateRole,
        canCreateProject,
        canEditProject,
        canDeleteProject,
        isAdmin,
        isProjectManager,
    };
};
