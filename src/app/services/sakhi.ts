import api from './api';

export interface UserProfile {
  age?: number;
  employment_status?: string;
  marital_status?: string;
  state?: string;
  language_preference?: string;
  query_category?: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp?: Date;
  schemes_referenced?: string[];
}

export interface ChatRequest {
  session_id: string;
  message: string;
  user_profile: UserProfile;
  language?: string;
}

export interface ChatResponse {
  response: string;
  detected_language: string;
  language_name: string;
  schemes_referenced: string[];
  success: boolean;
  error?: string;
}

export const sakhiService = {
  chat: async (request: ChatRequest): Promise<ChatResponse> => {
    const response = await api.post('/sakhi/chat', request);
    return response.data;
  },

  transcribeAudio: async (
    audioBlob: Blob,
    sessionId: string,
    profile: UserProfile
  ): Promise<ChatResponse & { transcribed_text: string }> => {
    const formData = new FormData();
    formData.append('audio', audioBlob, 'audio.webm');
    formData.append('session_id', sessionId);
    if (profile.state) formData.append('state', profile.state);
    if (profile.age) formData.append('age', profile.age.toString());
    if (profile.employment_status) formData.append('employment_status', profile.employment_status);
    if (profile.marital_status) formData.append('marital_status', profile.marital_status);
    if (profile.language_preference) formData.append('language_preference', profile.language_preference);
    if (profile.query_category) formData.append('query_category', profile.query_category);

    const response = await api.post('/sakhi/audio', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  getLanguages: async () => {
    const response = await api.get('/sakhi/languages');
    return response.data;
  },

  createUser: async (sessionId: string, profile: UserProfile) => {
    const response = await api.post('/users', {
      session_id: sessionId,
      ...profile,
    });
    return response.data;
  },

  updateUser: async (sessionId: string, profile: UserProfile) => {
    const response = await api.put(`/users/${sessionId}`, profile);
    return response.data;
  },
};