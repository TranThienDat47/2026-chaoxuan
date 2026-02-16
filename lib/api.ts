import axios from 'axios';
import { socket } from '@/lib/socket';

const API_URL = 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface RedEnvelope {
  id: string;
  amount: number;
  message: string;
  qrCode: string;
  link?: string;
  claimedAt: Date;
}

export const claimRedEnvelope = async (): Promise<RedEnvelope> => {
  const socketId = socket.id;
  try {
    const ipResponse = await axios.get('https://api.ipify.org?format=json');
    const ip = ipResponse.data.ip;
    const response = await api.post<RedEnvelope>('/red-envelopes/claim', { ip, socketId });
    return response.data;
  } catch (error) {
    // If IP fetch fails, try claiming without IP or handle error
    console.warn('Failed to get IP, claiming without IP');
    const response = await api.post<RedEnvelope>('/red-envelopes/claim', { ip: 'unknown', socketId });
    return response.data;
  }
};

export const getStats = async () => {
  const response = await api.get<{ total: number; claimed: number; remaining: number; indices: number[] }>('/red-envelopes/stats');
  return response.data;
};
