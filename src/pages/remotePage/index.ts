import { RouteObject } from 'react-router';

import {
  createBreadcrumbFn,
  createTitleFn,
} from '@shared/utils/routeHandleUtils';

export const remoteRoute = {
  path: '/remote-path',
  handle: {
    getBreadcrumb: createBreadcrumbFn('Ремоут-приложение'),
    getTitle: createTitleFn('Ремоут-приложение'),
  },
  children: [{ index: true, lazy: () => import('./remotePage') }],
} satisfies RouteObject;


