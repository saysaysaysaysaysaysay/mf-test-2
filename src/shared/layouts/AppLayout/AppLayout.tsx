import { Outlet } from 'react-router';

import { Breadcrumbs } from '@shared/components/Breadcrumbs';

export const AppLayout = () => {
  return (
    <div>
      <Breadcrumbs />
      <Outlet />
    </div>
  );
};

