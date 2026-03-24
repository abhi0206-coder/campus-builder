import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  User as FirebaseUser,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from './config';
import { User } from '@/types';

const googleProvider = new GoogleAuthProvider();

export const signUpWithEmail = async (email: string, password: string, name: string) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const fbUser = userCredential.user;
  return await createUserDocument(fbUser, name);
};

export const signInWithEmail = async (email: string, password: string) => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
};

export const signInWithGoogle = async () => {
  const userCredential = await signInWithPopup(auth, googleProvider);
  const fbUser = userCredential.user;
  
  // Check if document exists, if not create one
  const userRef = doc(db, 'users', fbUser.uid);
  const userSnap = await getDoc(userRef);
  
  if (!userSnap.exists()) {
    return await createUserDocument(fbUser, fbUser.displayName || 'Anonymous');
  }
  
  return fbUser;
};

export const logOut = async () => {
  return await signOut(auth);
};

// Helper to create the initial user document in Firestore
const createUserDocument = async (fbUser: FirebaseUser, name: string) => {
  const userData: User = {
    id: fbUser.uid,
    name: name,
    email: fbUser.email || '',
    photo: fbUser.photoURL || '',
    points: 0,
    skillsInProgress: [],
    completedTasks: [],
    completedProjects: [],
    joinedCommunities: [],
    createdAt: new Date().toISOString(),
  };

  await setDoc(doc(db, 'users', fbUser.uid), userData);
  return fbUser;
};
