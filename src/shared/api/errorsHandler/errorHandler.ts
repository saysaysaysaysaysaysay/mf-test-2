import axios from 'axios';

import { messageFromErrorCode, errorsMapping } from './errorsMapping';
import { HTTPError } from './HttpError';
import { HTTPErrorData } from './types';

// Основная задача обработки ошибок на этом уровне - это привести ошибку к HttpError и пробросить дальше
export const errorHandler = (error: unknown) => {
  // Сперва убедимся что это ошибка действительно относится к Axios
  //   HTTPErrorData - это тип ошибки, который возвращает ваш сервер,
  //   в идеале - он должен быть одинаковый для всех ошибок,
  //   это нужно согласовать с бекендом на стадии проектирования API
  if (!axios.isAxiosError<HTTPErrorData>(error)) {
    throw new HTTPError();
  }

  // Далее пытаемся сформировать HttpError из ответа сервера (основной сценарий)
  const { response } = error;

  if (response) {
    const message = messageFromErrorCode(
      response.data.errorCode,
      errorsMapping,
    );
    throw new HTTPError(
      message ?? response.data.message,
      response.data.statusCode,
    );
  }

  // Далее пытаемся сформировать хоть какой-то вменяемый HttpError, из того что есть
  const { message, status, code } = error;

  if (code && status) {
    throw new HTTPError(code, status);
  }

  if (message) {
    throw new HTTPError(message);
  }

  throw new HTTPError();
};
