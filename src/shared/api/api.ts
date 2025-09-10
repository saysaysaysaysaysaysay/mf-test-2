import axios from 'axios';

import { errorHandler } from './errorsHandler';

export const api = axios.create({ baseURL: import.meta.env.APP_API_URL });

// Добавляем обработчик ошибок, см. подробности в ./errorHandler
api.interceptors.response.use(
  (response) => response,
  (error) => errorHandler(error),
);
