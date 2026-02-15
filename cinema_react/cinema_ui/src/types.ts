export interface Show {
    id: number;
    movie_title: string;
    room: string;
    price: number;
    available_seats: number;
}

export interface Reservation {
    id?: number;
    show: number;
    customer_name: string;
    seats: number;
    status: 'RESERVED' | 'CONFIRMED' | 'CANCELLED';
}