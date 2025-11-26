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
    <div className="idea-form-card">
      <div className="form-decoration"></div>
      
      <div className="form-header">
        <Sparkles className="icon-md" style={{ color: 'var(--firebase-yellow)' }} />
        <h2>Share a New Idea</h2>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title" className="form-label">Title</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What's your big idea?"
            className="form-input"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="description" className="form-label">Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Elaborate on the details..."
            rows={3}
            className="form-input"
            required
          />
        </div>

        {error && (
          <div className="error-msg">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-submit"
        >
          {isSubmitting ? (
            <Loader2 className="icon-md animate-spin" />
          ) : (
            <>
              <PlusCircle className="icon-md" />
              <span>Add to Board</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default AddIdeaForm;