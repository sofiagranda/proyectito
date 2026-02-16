// src/types/cinema.ts
export interface MongoMovie {
    _id: string;
    movie_title: string;
    genre: string;
    rating: string;
    is_active: boolean,
}

export interface ReservationEvent {
    _id: string;
    reservation_id: number;
    event_type: 'CREATED' | 'CONFIRMED' | 'CANCELLED' | 'CHECKED_IN';
    source: 'WEB' | 'MOBILE' | 'SYSTEM';
    note: string;
    timestamp: string;
}