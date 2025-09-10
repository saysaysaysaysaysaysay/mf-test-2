import { RouteObject } from 'react-router';

import { createBreadcrumbFn, createTitleFn } from '@shared/utils/routeHandleUtils';

export const notFoundRoute: RouteObject = {
  path: '*',
  handle: {
    getBreadcrumb: createBreadcrumbFn('Несуществующая страница'),
    getTitle: createTitleFn('Страница не найдена'),
  },
  lazy: () => import('./notFound'),
};
