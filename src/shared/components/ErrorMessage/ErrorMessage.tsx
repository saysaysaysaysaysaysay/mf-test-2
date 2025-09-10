import Message from '@ff/ui-kit/lib/esm/components/Message';
import Typography from '@ff/ui-kit/lib/esm/components/Typography';
import { FC } from 'react';

type ErrorMessageProps = { message?: string };

export const ErrorMessage: FC<ErrorMessageProps> = ({ message }) => {
  return (
    <Message type="danger" variant="outline">
      <Typography fontWeight="bold">Error:</Typography>
      <Typography>{message ?? 'Неизвестная ошибка'}</Typography>
    </Message>
  );
};
