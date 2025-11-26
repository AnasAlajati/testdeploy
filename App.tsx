import React, { useEffect, useState } from 'react';
import { subscribeToIdeas } from './services/firestoreService';
import { Idea } from './types';
import { firebaseConfig } from './firebase';
import IdeaCard from './components/IdeaCard';
import AddIdeaForm from './components/AddIdeaForm';
import { Flame, Database } from 'lucide-react';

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
    <div className="app-container">
      
      {/* Header */}
      <header className="app-header">
        <div className="container header-content">
          <div className="logo-section">
            <div className="logo-icon">
              <Flame className="icon-lg fill-current" />
            </div>
            <div className="app-title">
              <h1>IdeaFlow</h1>
              <div className="project-id">
                Project: <span>{firebaseConfig.projectId}</span>
              </div>
            </div>
          </div>
          <div className="status-section">
            <div className="live-badge">
              <div className="pulse-dot"></div>
              Live Connection
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container" style={{ paddingTop: '2rem', paddingBottom: '5rem' }}>
        <div className="grid-layout">
          
          {/* Left Sidebar (Form) */}
          <div className="sidebar-sticky">
             <AddIdeaForm />
             
             <div className="info-card">
                <h3>
                  <Database className="icon-sm" style={{ color: 'var(--firebase-blue)' }} />
                  How it works
                </h3>
                <p>
                  This demo uses <strong>Cloud Firestore</strong> with <span className="code-badge">onSnapshot</span> listeners. 
                  Any changes you make (add, vote, delete) are instantly reflected across all connected clients.
                </p>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Collection: <span className="code-badge">ideas</span>
                </div>
             </div>
          </div>

          {/* Right Column (List) */}
          <div className="main-content">
            <div className="board-header">
              <h2>Community Board</h2>
              <span className="count-badge">
                {ideas.length} {ideas.length === 1 ? 'Idea' : 'Ideas'}
              </span>
            </div>

            {loading ? (
              <div className="ideas-grid">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="skeleton-card"></div>
                ))}
              </div>
            ) : ideas.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">
                  <Flame className="icon-lg" />
                </div>
                <h3 style={{ margin: '0 0 0.5rem', fontWeight: 600 }}>No ideas yet</h3>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Be the first to share something amazing!</p>
              </div>
            ) : (
              <div className="ideas-grid">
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