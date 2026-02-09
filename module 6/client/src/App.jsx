import React from 'react';
import DiscussionBoard from './components/DiscussionBoard';

function App() {
    const demoTaskId = "64b0f1a9e8b9f1a9e8b9f1a9";
    const demoUserId = "64b0f1a9e8b9f1a9e8b9f1b0";

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50/30 py-12">
            <div className="max-w-4xl mx-auto px-6">
                <header className="mb-10 text-center">
                    <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
                        Task Workspace
                    </h1>
                    <p className="text-slate-500 text-lg">Manage your project communication efficiently</p>
                </header>

                <main className="space-y-8">
                    <section className="card-premium p-8">
                        <div className="flex items-center gap-4 mb-4">
                            <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider rounded-full">
                                Feature
                            </span>
                            <span className="text-slate-400 text-sm">Task ID: {demoTaskId}</span>
                        </div>
                        <h2 className="text-2xl font-bold text-slate-800 mb-3">Implement Backend API</h2>
                        <p className="text-slate-600 leading-relaxed max-w-2xl">
                            Complete the integration of the comment system with the primary task management workflow.
                            Ensure all attachments are correctly mapped to their respective comments.
                        </p>
                    </section>

                    <DiscussionBoard taskId={demoTaskId} currentUserId={demoUserId} />
                </main>

                <footer className="mt-16 text-center text-slate-400 text-sm">
                    &copy; 2026 Management Suite &bull; All rights reserved.
                </footer>
            </div>
        </div>
    );
}

export default App;
