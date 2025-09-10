import '@tanstack/react-query';

import { HTTPError } from '@shared/api/errorsHandler/HttpError';

declare module '@tanstack/react-query' {
  interface Register {
    defaultError: HTTPError;
  }
}
