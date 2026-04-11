import { useState, useCallback } from 'react';
import { sakhiService, ChatMessage, UserProfile } from '../services/sakhi';
import { v4 as uuidv4 } from 'uuid';

const SESSION_KEY = 'arthika_session_id';

function getSessionId(): string {
  let id = localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = uuidv4();
    localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

export function useSakhi() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [sessionId] = useState(getSessionId);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    language_preference: 'english',
  });

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      role: 'user',
      content: text,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      const response = await sakhiService.chat({
        session_id: sessionId,
        message: text,
        user_profile: userProfile,
      });

      const assistantMsg: ChatMessage = {
        role: 'assistant',
        content: response.response,
        timestamp: new Date(),
        schemes_referenced: response.schemes_referenced,
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Sorry, I am having trouble connecting. Please try again.',
        timestamp: new Date(),
      }]);
    } finally {
      setLoading(false);
    }
  }, [sessionId, userProfile]);

  const sendAudio = useCallback(async (audioBlob: Blob) => {
    setLoading(true);
    try {
      const response = await sakhiService.transcribeAudio(
        audioBlob,
        sessionId,
        userProfile
      );

      if (response.transcribed_text) {
        setMessages(prev => [...prev, {
          role: 'user',
          content: response.transcribed_text,
          timestamp: new Date(),
        }]);
      }

      setMessages(prev => [...prev, {
        role: 'assistant',
        content: response.response,
        timestamp: new Date(),
        schemes_referenced: response.schemes_referenced,
      }]);
    } catch (err) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Could not process audio. Please try typing instead.',
        timestamp: new Date(),
      }]);
    } finally {
      setLoading(false);
    }
  }, [sessionId, userProfile]);

  const updateProfile = useCallback((profile: Partial<UserProfile>) => {
    setUserProfile(prev => ({ ...prev, ...profile }));
  }, []);

  const clearChat = useCallback(() => {
    setMessages([]);
  }, []);

  return {
    messages,
    loading,
    sessionId,
    userProfile,
    sendMessage,
    sendAudio,
    updateProfile,
    clearChat,
  };
}