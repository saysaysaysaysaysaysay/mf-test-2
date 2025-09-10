import Spinner from '@ff/ui-kit/lib/esm/components/Spinner';
import { useEffect } from 'react';
import { useAuth, hasAuthParams } from 'react-oidc-context';
import { Outlet } from 'react-router';

import { ErrorMessage } from '../ErrorMessage';

import classes from './Protected.module.css';

export const Protected = () => {
  const auth = useAuth();

  useEffect(() => {
    if (
      !(
        hasAuthParams()
        || auth.isAuthenticated
        || auth.activeNavigator
        || auth.isLoading
      )
    ) {
      void auth.signinRedirect();
    }
  }, [auth]);

  if (auth.isAuthenticated) {
    return <Outlet />;
  }

  return (
    <main className={classes.protectedLayout}>
      {auth.error && <ErrorMessage message={auth.error.message} />}
      {auth.isLoading && <Spinner size="large" />}
      {!auth.error && !auth.isLoading && (
        <ErrorMessage message="Неизвестная ошибка авторизации" />
      )}
    </main>
  );
};
