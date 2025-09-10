import { RouteObject } from 'react-router';

import { createBreadcrumbFn, createTitleFn } from '@shared/utils/routeHandleUtils';

export const mainRoute = {
  path: '/',
  handle: {
    getBreadcrumb: createBreadcrumbFn('Главная'),
    getTitle: createTitleFn('Главная'),
  },
  children: [{ index: true, lazy: () => import('./main') }],
} satisfies RouteObject;
