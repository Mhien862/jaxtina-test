import {
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { getFirebaseAuth } from '@/lib/firebase';
import { api } from './api';
import { LoginCredentials, User } from '@/types';
import { STORAGE_KEYS } from '@/lib/constants';
import { storage } from '@/lib/storage';

export const authService = {
  // Firebase authentication
  loginWithFirebase: async (credentials: LoginCredentials): Promise<User> => {
    try {
      const auth = getFirebaseAuth();
      const userCredential = await signInWithEmailAndPassword(
        auth,
        credentials.email,
        credentials.password
      );
      
      const token = await userCredential.user.getIdToken();
      
      const user: User = {
        id: userCredential.user.uid,
        email: userCredential.user.email || '',
        firstName: userCredential.user.displayName?.split(' ')[0] || '',
        lastName: userCredential.user.displayName?.split(' ')[1] || '',
        token,
      };
      
      storage.set(STORAGE_KEYS.AUTH_TOKEN, token);
      storage.set(STORAGE_KEYS.USER_DATA, user);
      
      return user;
    } catch (error: unknown) {
      throw new Error('Invalid email or password');
    }
  },

  // DummyJSON authentication (fallback)
  loginWithDummyJSON: async (credentials: LoginCredentials): Promise<User> => {
    try {
      const response = await api.post<{
        id: number;
        email: string;
        firstName: string;
        lastName: string;
        token: string;
      }>('/auth/login', {
        username: credentials.email.split('@')[0], // Use email prefix as username
        password: credentials.password,
        expiresInMins: 60,
      });

      const user: User = {
        id: response.id.toString(),
        email: response.email,
        firstName: response.firstName,
        lastName: response.lastName,
        token: response.token,
      };

      storage.set(STORAGE_KEYS.AUTH_TOKEN, response.token);
      storage.set(STORAGE_KEYS.USER_DATA, user);

      return user;
    } catch (error: unknown) {
      throw new Error('Invalid email or password');
    }
  },

  // Primary login method (try Firebase first, fallback to DummyJSON)
  login: async (credentials: LoginCredentials): Promise<User> => {
    try {
      // Try Firebase first
      return await authService.loginWithFirebase(credentials);
    } catch (firebaseError) {
      // Fallback to DummyJSON
      try {
        return await authService.loginWithDummyJSON(credentials);
      } catch (dummyError) {
        throw new Error('Invalid email or password');
      }
    }
  },

  logout: async (): Promise<void> => {
    try {
      const auth = getFirebaseAuth();
      await signOut(auth);
    } catch (error) {
      // Ignore Firebase errors on logout
    } finally {
      storage.remove(STORAGE_KEYS.AUTH_TOKEN);
      storage.remove(STORAGE_KEYS.USER_DATA);
    }
  },

  getCurrentUser: (): User | null => {
    return storage.get<User>(STORAGE_KEYS.USER_DATA);
  },

  isAuthenticated: (): boolean => {
    const token = storage.get<string>(STORAGE_KEYS.AUTH_TOKEN);
    return !!token;
  },
};

