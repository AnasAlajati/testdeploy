import { 
  collection, 
  addDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  updateDoc, 
  doc, 
  deleteDoc, 
  serverTimestamp,
  increment 
} from "firebase/firestore";
import { db } from "../firebase";
import { Idea, NewIdea } from "../types";

const COLLECTION_NAME = 'ideas';

/**
 * Subscribe to the ideas collection with real-time updates
 */
export const subscribeToIdeas = (callback: (ideas: Idea[]) => void) => {
  const q = query(collection(db, COLLECTION_NAME), orderBy('createdAt', 'desc'));
  
  return onSnapshot(q, (snapshot) => {
    const ideas = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Idea[];
    callback(ideas);
  }, (error) => {
    console.error("Error listening to ideas:", error);
  });
};

/**
 * Add a new idea to Firestore
 */
export const addIdea = async (idea: NewIdea) => {
  try {
    await addDoc(collection(db, COLLECTION_NAME), {
      ...idea,
      votes: 0,
      createdAt: Date.now() // Using client timestamp for simpler sorting in this demo
    });
  } catch (error) {
    console.error("Error adding document: ", error);
    throw error;
  }
};

/**
 * Increment the vote count for an idea
 */
export const voteIdea = async (id: string) => {
  try {
    const ideaRef = doc(db, COLLECTION_NAME, id);
    await updateDoc(ideaRef, {
      votes: increment(1)
    });
  } catch (error) {
    console.error("Error voting for idea:", error);
    throw error;
  }
};

/**
 * Delete an idea
 */
export const deleteIdea = async (id: string) => {
  try {
    await deleteDoc(doc(db, COLLECTION_NAME, id));
  } catch (error) {
    console.error("Error deleting idea:", error);
    throw error;
  }
};