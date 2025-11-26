import React from 'react';
import { Idea } from '../types';
import { voteIdea, deleteIdea } from '../services/firestoreService';
import { Trash2, ThumbsUp, Clock } from 'lucide-react';

interface IdeaCardProps {
  idea: Idea;
}

const IdeaCard: React.FC<IdeaCardProps> = ({ idea }) => {
  
  const handleVote = async () => {
    try {
      await voteIdea(idea.id);
    } catch (e) {
      console.error("Failed to vote", e);
    }
  };

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this idea?')) {
      try {
        await deleteIdea(idea.id);
      } catch (e) {
        console.error("Failed to delete", e);
      }
    }
  };

  const formattedDate = new Date(idea.createdAt).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="idea-card">
      <div className="card-header">
        <h3 className="card-title">{idea.title}</h3>
        <span className="card-time">
          <Clock className="icon-sm" style={{marginRight: '0.25rem'}} />
          {formattedDate}
        </span>
      </div>
      
      <p className="card-desc">
        {idea.description}
      </p>
      
      <div className="card-actions">
        <button 
          onClick={handleVote}
          className={`btn-vote ${idea.votes > 0 ? 'has-votes' : ''}`}
        >
          <ThumbsUp className={`icon-sm ${idea.votes > 0 ? 'fill-current' : ''}`} />
          <span>{idea.votes}</span>
        </button>

        <button 
          onClick={handleDelete}
          className="btn-delete"
          aria-label="Delete idea"
        >
          <Trash2 className="icon-sm" />
        </button>
      </div>
    </div>
  );
};

export default IdeaCard;