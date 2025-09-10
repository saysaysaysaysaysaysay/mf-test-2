import { useRouteError } from 'react-router';

import { ErrorMessage } from '../ErrorMessage';

export const ErrorBoundary = () => {
  const error = useRouteError();
  if (error instanceof Error) {
    return <ErrorMessage message={error.message} />;
  }

  return <ErrorMessage message="Непредвиденная ошибка" />;
};
