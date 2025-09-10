/* eslint-disable camelcase */
import { UserManager, WebStorageStateStore } from 'oidc-client-ts';

const userStore = new WebStorageStateStore({ store: window.sessionStorage });

export const userManager = new UserManager({
  authority: import.meta.env.APP_AUTH_AUTHORITY,
  client_id: import.meta.env.APP_AUTH_CLIENT,
  redirect_uri: `${window.location.origin}${window.location.pathname}`,
  post_logout_redirect_uri: window.location.origin,
  userStore,
  monitorSession: true,
});

export const onSigninCallback = () => {
  window.history.replaceState({}, document.title, window.location.pathname);
};
