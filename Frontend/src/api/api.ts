import axios from 'axios';
import type { Meeting, Team } from '../types.js';

const API = axios.create({ baseURL: '/api' });

export const getTeams = () => API.get<Team[]>('/teams');

export const getMeetingsByTeam = (teamId: number) =>
  API.get<Meeting[]>(`/meetings/team/${teamId}`);

export const getMeeting = (id: number) =>
  API.get<Meeting>(`/meetings/${id}`);

export const addMeeting = (data: Omit<Meeting, 'meeting_id'>) =>
  API.post<{ message: string; meeting_id: number }>('/meetings', data);

export const updateMeeting = (id: number, data: Omit<Meeting, 'meeting_id'>) =>
  API.put<{ message: string }>(`/meetings/${id}`, data);

export const deleteMeeting = (id: number) =>
  API.delete<{ message: string }>(`/meetings/${id}`);
