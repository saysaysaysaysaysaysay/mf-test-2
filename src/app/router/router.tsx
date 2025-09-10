import { useEffect, useState } from 'react';
import { createBrowserRouter, RouteObject, RouterProvider } from 'react-router';

import { initAndLoadAllRemoteRoutes } from '@entities/remote-module/utils/remote-module.utils';
import { mainRoute } from '@pages/main';
import { notFoundRoute } from '@pages/notFound';
import { Root } from '@shared/components/Root';
import { AppLayout } from '@shared/layouts/AppLayout/index';


const createAppRoutes = (
  dynamicRoutes: RouteObject[] = [],
): RouteObject[] => [
  {
    element: <Root />,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            path: mainRoute.path,
            handle: mainRoute.handle,
            children: [
              ...mainRoute.children,
              ...dynamicRoutes,
              notFoundRoute,
            ],
          },
        ],
      },
    ],
  },
];

export const AppBrowserRouter = () => {
  const [router, setRouter] = useState<ReturnType<typeof createBrowserRouter>>(
    () => createBrowserRouter(createAppRoutes()),
  );

  useEffect(() => {
    const loadAndInitRoutes = async () => {
      const remoteRoutes = await initAndLoadAllRemoteRoutes();
      const routes = createAppRoutes(remoteRoutes);
      const newRouter = createBrowserRouter(routes);
      setRouter(newRouter);
    };

    void loadAndInitRoutes();
  }, []);

  return <RouterProvider router={router} />;
};
