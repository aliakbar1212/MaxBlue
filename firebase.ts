import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, collection, addDoc, getDocs, query, orderBy, Timestamp } from 'firebase/firestore';
import firebaseConfig from './firebase-applet-config.json';

// Initialize Firebase SDK
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth();

export interface BulkOrderQuery {
  id?: string;
  fullName: string;
  companyName: string;
  email: string;
  volume: string;
  requirements: string;
  createdAt: Timestamp;
}

export const submitQuery = async (data: Omit<BulkOrderQuery, 'id' | 'createdAt'>) => {
  try {
    await addDoc(collection(db, 'queries'), {
      ...data,
      createdAt: Timestamp.now()
    });
  } catch (error) {
    console.error('Error submitting query:', error);
    throw error;
  }
};

export const getQueries = async () => {
  try {
    const q = query(collection(db, 'queries'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as BulkOrderQuery[];
  } catch (error) {
    console.error('Error fetching queries:', error);
    throw error;
  }
};
