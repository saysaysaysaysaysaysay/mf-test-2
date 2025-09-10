import { QueryClientProvider } from '@tanstack/react-query';

import { AppBrowserRouter } from '@app/router';
import { queryClient } from '@shared/queryClient';

export const App = () => (
  <QueryClientProvider client={queryClient}>
    <AppBrowserRouter />
  </QueryClientProvider>
);
