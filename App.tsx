import React, { useEffect, useState } from 'react';
import { subscribeToIdeas } from './services/firestoreService';
import { Idea } from './types';
import IdeaCard from './components/IdeaCard';
import AddIdeaForm from './components/AddIdeaForm';
import { Flame, Database, Github } from 'lucide-react';

function App() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [loading, setLoading] = useState(true);

  // Set up real-time listener on mount
  useEffect(() => {
    const unsubscribe = subscribeToIdeas((updatedIdeas) => {
      setIdeas(updatedIdeas);
      setLoading(false);
    });

    // Cleanup listener on unmount
    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen pb-20">
      
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-tr from-firebase-yellow to-firebase-orange p-2 rounded-lg">
              <Flame className="w-6 h-6 text-white fill-current" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800 tracking-tight">IdeaFlow</h1>
              <p className="text-xs text-slate-500 font-medium">Powered by Firestore</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 text-sm font-medium text-slate-600">
            <div className="hidden md:flex items-center px-3 py-1 bg-green-50 text-green-700 rounded-full border border-green-100">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              Live Connection
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Sidebar (Form) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit">
             <AddIdeaForm />
             
             <div className="mt-6 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                  <Database className="w-4 h-4 mr-2 text-firebase-blue" />
                  How it works
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  This demo uses <strong>Cloud Firestore</strong> with <code>onSnapshot</code> listeners. 
                  Any changes you make (add, vote, delete) are instantly reflected across all connected clients.
                </p>
                <div className="text-xs text-gray-400">
                  <p>Collection: <code className="bg-gray-100 px-1 py-0.5 rounded text-gray-600">ideas</code></p>
                </div>
             </div>
          </div>

          {/* Right Column (List) */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Community Board</h2>
              <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium">
                {ideas.length} {ideas.length === 1 ? 'Idea' : 'Ideas'}
              </span>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-48 bg-white rounded-xl animate-pulse border border-gray-100"></div>
                ))}
              </div>
            ) : ideas.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
                <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Flame className="w-8 h-8 text-gray-300" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">No ideas yet</h3>
                <p className="text-gray-500 mt-1">Be the first to share something amazing!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ideas.map((idea) => (
                  <IdeaCard key={idea.id} idea={idea} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;