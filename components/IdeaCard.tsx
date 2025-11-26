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
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 transition-all duration-300 hover:shadow-md hover:border-firebase-blue/30 group">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-gray-800 leading-tight">{idea.title}</h3>
        <span className="flex items-center text-xs text-gray-400 whitespace-nowrap ml-4">
          <Clock className="w-3 h-3 mr-1" />
          {formattedDate}
        </span>
      </div>
      
      <p className="text-gray-600 mb-6 text-sm leading-relaxed min-h-[3rem]">
        {idea.description}
      </p>
      
      <div className="flex items-center justify-between pt-4 border-t border-gray-50">
        <button 
          onClick={handleVote}
          className="flex items-center space-x-2 bg-slate-50 hover:bg-firebase-blue/10 text-slate-600 hover:text-firebase-blue px-3 py-1.5 rounded-full transition-colors duration-200"
        >
          <ThumbsUp className={`w-4 h-4 ${idea.votes > 0 ? 'fill-current text-firebase-blue' : ''}`} />
          <span className="font-semibold text-sm">{idea.votes}</span>
        </button>

        <button 
          onClick={handleDelete}
          className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all duration-200 opacity-0 group-hover:opacity-100 focus:opacity-100"
          aria-label="Delete idea"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default IdeaCard;