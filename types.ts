export interface Idea {
  id: string;
  title: string;
  description: string;
  votes: number;
  createdAt: number;
}

export type NewIdea = Omit<Idea, 'id' | 'votes' | 'createdAt'>;