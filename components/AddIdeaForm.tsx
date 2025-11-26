import React, { useState } from 'react';
import { addIdea } from '../services/firestoreService';
import { PlusCircle, Loader2, Sparkles } from 'lucide-react';

const AddIdeaForm: React.FC = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    setIsSubmitting(true);
    setError(null);

    try {
      await addIdea({ title, description });
      setTitle('');
      setDescription('');
    } catch (e) {
      setError('Failed to add idea. Check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-firebase-navy to-slate-900 rounded-2xl shadow-xl p-6 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-firebase-blue rounded-full opacity-10 blur-3xl"></div>
      
      <div className="relative z-10">
        <div className="flex items-center space-x-2 mb-6">
          <Sparkles className="text-firebase-yellow w-5 h-5" />
          <h2 className="text-xl font-bold">Share a New Idea</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Title</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What's your big idea?"
              className="w-full bg-slate-800/50 border border-slate-700 focus:border-firebase-yellow rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:ring-1 focus:ring-firebase-yellow outline-none transition-all"
              required
            />
          </div>
          
          <div>
            <label htmlFor="description" className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Description</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Elaborate on the details..."
              rows={3}
              className="w-full bg-slate-800/50 border border-slate-700 focus:border-firebase-yellow rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:ring-1 focus:ring-firebase-yellow outline-none transition-all resize-none"
              required
            />
          </div>

          {error && (
            <div className="text-red-400 text-sm bg-red-900/20 p-2 rounded">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-firebase-amber hover:bg-firebase-orange text-white font-semibold py-2.5 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-orange-900/20"
          >
            {isSubmitting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <PlusCircle className="w-5 h-5" />
                <span>Add to Board</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddIdeaForm;