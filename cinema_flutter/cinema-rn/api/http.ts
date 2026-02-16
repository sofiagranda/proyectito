// src/api/http.ts
import axios from 'axios';

const http = axios.create({
    baseURL: 'http://192.168.100.19:8000/api/', // IP para emulador Android
    timeout: 5000,
});

export default http;