// src/api/cinema.api.ts
import http from './http';
import { MongoMovie, ReservationEvent } from '../types/cinema';

export const getMovieCatalog = () => http.get<MongoMovie[]>('movie-catalog/');
export const getReservationEvents = () => http.get<ReservationEvent[]>('reservation-events/');

export const createMovie = (data: any) => http.post('movie-catalog/', data);

export const updateMovie = (id: string, data: any) => http.put(`movie-catalog/${id}/`, data);

export const deleteMovie = (id: string) => http.delete(`movie-catalog/${id}/`); 