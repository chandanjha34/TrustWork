'use client';

import { useState, useEffect, useCallback } from 'react';
import { useWallet } from '@demox-labs/aleo-wallet-adapter-react';

interface BlissSession {
  isConnected: boolean;
  address: string | null;
  isVerified: boolean;
  sessionId: string | null;
}

const STORAGE_KEY = 'bliss-session';

/**
 * Hook for managing Bliss app session state
 */
export function useTrustWorkSession() {
  const { connected, publicKey, disconnect } = useWallet();
  
  const [session, setSession] = useState<BlissSession>({
    isConnected: false,
    address: null,
    isVerified: false,
    sessionId: null,
  });

  // Load session from localStorage on mount
  useEffect(() => {
    try {
      const savedSession = localStorage.getItem(STORAGE_KEY);
      if (savedSession) {
        const parsed = JSON.parse(savedSession);
        // Only restore if wallet is still connected and addresses match
        if (connected && publicKey && parsed.address === publicKey) {
          setSession(prev => ({
            ...prev,
            ...parsed,
            isConnected: connected,
          }));
        }
      }
    } catch (error) {
      console.error('Failed to load session:', error);
    }
  }, [connected, publicKey]);

  // Update session when wallet connection changes
  useEffect(() => {
    setSession(prev => ({
      ...prev,
      isConnected: connected,
      address: publicKey || null,
      // Clear verification if wallet disconnected
      ...(connected ? {} : { 
        verificationRecord: null, 
        isVerified: false,
        sessionId: null 
      }),
    }));
  }, [connected, publicKey]);

  // Save session to localStorage whenever it changes
  useEffect(() => {
    if (session.address) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
      } catch (error) {
        console.error('Failed to save session:', error);
      }
    }
  }, [session]);

  return {
    // Session state
    session,
    isConnected: session.isConnected,
    address: session.address,
    isVerified: session.isVerified,
    sessionId: session.sessionId,
  };
}