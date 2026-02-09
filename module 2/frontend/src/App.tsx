import { useState } from 'react'
import { Plus, LayoutGrid, List, Shield, Settings } from 'lucide-react'
import { useRole } from './hooks/useRole'
import type { UserRole } from './hooks/useRole'
import { ProjectCard } from './components/projects/ProjectCard'
import type { Project } from './components/projects/ProjectCard'
import { ProjectTable } from './components/projects/ProjectTable'
import { ProjectForm } from './components/projects/ProjectForm'
import type { ProjectFormData } from './components/projects/ProjectForm'

const INITIAL_PROJECTS: Project[] = [
  {
    id: '1',
    name: 'Website Redesign',
    description: 'Overhaul of the corporate website with modern design and improved SEO focus.',
    startDate: '2024-01-15',
    endDate: '2024-03-30',
    status: 'Active',
    milestones: [
      { id: 'm1', title: 'Design Mockups', dueDate: '2024-02-01', status: 'Completed' },
      { id: 'm2', title: 'Frontend Development', dueDate: '2024-03-01', status: 'Pending' }
    ],
    ownerId: 'pm-1',
    ownerName: 'Sarah Connor'
  },
  {
    id: '2',
    name: 'Mobile App V2',
    description: 'Implementing cross-platform mobile application for customer loyalty program.',
    startDate: '2023-11-01',
    endDate: '2024-05-15',
    status: 'On Hold',
    template: 'Waterfall',
    milestones: [],
    ownerId: 'pm-2',
    ownerName: 'John Doe'
  },
  {
    id: '3',
    name: 'Cloud Migration',
    description: 'Transitioning on-premise infrastructure to AWS cloud services for scalability.',
    startDate: '2023-09-10',
    endDate: '2023-12-20',
    status: 'Completed',
    template: 'Waterfall',
    milestones: [
      { id: 'm3', title: 'AWS Setup', dueDate: '2023-10-01', status: 'Completed' }
    ],
    ownerId: 'pm-1',
    ownerName: 'Sarah Connor'
  },
  {
    id: '4',
    name: 'Internal HR Portal',
    description: 'Developing a central hub for employee management and benefits tracking.',
    startDate: '2024-02-01',
    endDate: '2024-06-30',
    status: 'Active',
    template: 'Kanban Board',
    milestones: [],
    ownerId: 'admin-1',
    ownerName: 'Admin User'
  },
  {
    id: '5',
    name: 'Data Analytics Engine',
    description: 'Building a robust engine for processing large datasets and generating insights.',
    startDate: '2024-03-01',
    endDate: '2024-08-31',
    status: 'Active',
    template: 'Standard Agile',
    milestones: [],
    ownerId: 'pm-1',
    ownerName: 'Sarah Connor'
  },
  {
    id: '6',
    name: 'Inventory System',
    description: 'Upgrading the legacy inventory tracking system with real-time updates.',
    startDate: '2023-12-05',
    endDate: '2024-04-10',
    status: 'On Hold',
    template: 'Waterfall',
    milestones: [],
    ownerId: 'pm-2',
    ownerName: 'John Doe'
  },
];

function App() {
  const { role, setRole, userId, canCreateProject, canEditProject, canDeleteProject } = useRole('Admin');
  const [view, setView] = useState<'grid' | 'table'>('grid');
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | undefined>(undefined);
  const [myProjectsOnly, setMyProjectsOnly] = useState(false);

  const filteredProjects = (myProjectsOnly && role === 'Project Manager')
    ? projects.filter(p => p.ownerId === userId)
    : projects;

  const handleCreateOrUpdateProject = (data: ProjectFormData) => {
    if (editingProject) {
      setProjects(projects.map(p => p.id === editingProject.id ? { ...editingProject, ...data } : p));
    } else {
      const newProject: Project = {
        id: Math.random().toString(36).substr(2, 9),
        ...data,
        ownerId: userId,
        ownerName: role === 'Admin' ? 'Admin User' : role === 'Project Manager' ? 'Sarah Connor' : 'Standard User',
      };
      setProjects([newProject, ...projects]);
    }
    setShowForm(false);
    setEditingProject(undefined);
  };

  const handleEditProject = (project: Project) => {
    setEditingProject(project);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingProject(undefined);
  };

  const handleDeleteProject = (id: string) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navigation / Header */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Settings className="text-white w-6 h-6" />
              </div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">ProjectPro</h1>
            </div>

            <div className="hidden md:flex items-center space-x-6">
              <span
                onClick={() => setView('grid')}
                className="text-sm font-medium cursor-pointer transition-colors text-blue-600 border-b-2 border-blue-600 pb-5 mt-5"
              >
                Projects
              </span>
            </div>

            {/* Role Switcher Demo Control */}
            <div className="flex items-center space-x-4 bg-slate-100 p-1 rounded-lg">
              {(['Admin', 'Project Manager', 'User'] as UserRole[]).map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all relative group overflow-hidden ${role === r
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                    }`}
                >
                  <span className="relative z-10">{r}</span>
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Projects Overview</h2>
            <p className="text-slate-500 flex items-center mt-1">
              <Shield className="w-4 h-4 mr-1.5 text-blue-500" />
              Logged in as <span className="font-semibold text-slate-700 ml-1">{role}</span>
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <div className="bg-white border border-slate-200 rounded-lg p-1 flex">
              <button
                onClick={() => setView('grid')}
                className={`p-1.5 rounded-md transition-all ${view === 'grid' ? 'bg-slate-100 text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
                title="Grid View"
              >
                <LayoutGrid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setView('table')}
                className={`p-1.5 rounded-md transition-all ${view === 'table' ? 'bg-slate-100 text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
                title="Table View"
              >
                <List className="w-5 h-5" />
              </button>
            </div>

            {role === 'Project Manager' && (
              <label className="flex items-center space-x-2 bg-white border border-slate-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-50 transition-colors">
                <input
                  type="checkbox"
                  checked={myProjectsOnly}
                  onChange={(e) => setMyProjectsOnly(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-slate-700 whitespace-nowrap">My Projects</span>
              </label>
            )}

            {canCreateProject && (
              <button
                onClick={() => setShowForm(true)}
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 shadow-md hover:shadow-lg transition-all"
              >
                <Plus className="w-5 h-5 mr-2" />
                Create Project
              </button>
            )}
          </div>
        </div>

        {/* Modal-like Form Overlay */}
        {showForm && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="w-full max-w-2xl animate-in fade-in zoom-in duration-200">
              <ProjectForm
                onSubmit={handleCreateOrUpdateProject}
                onCancel={handleCancelForm}
                canCreate={canCreateProject}
                initialData={editingProject}
              />
            </div>
          </div>
        )}

        {view === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                canDelete={canDeleteProject(project)}
                canEdit={canEditProject(project)}
                isOwner={project.ownerId === userId}
                onDelete={handleDeleteProject}
                onEdit={handleEditProject}
              />
            ))}
          </div>
        ) : (
          <ProjectTable
            projects={filteredProjects}
            canDeleteProject={canDeleteProject}
            canEditProject={canEditProject}
            onDelete={handleDeleteProject}
            onEdit={handleEditProject}
          />
        )}
      </main>

      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-t border-slate-200">
        <p className="text-center text-slate-400 text-sm">
          &copy; 2024 ProjectPro Management Module. All rights reserved.
        </p>
      </footer>
    </div>
  )
}

export default App
