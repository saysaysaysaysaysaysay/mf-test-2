import { loadRemote, registerRemotes } from '@module-federation/enhanced/runtime';
import { RouteObject } from 'react-router';

import { loadRemoteConfig } from '../hooks/use-load-remote-config';
import { RemoteModule } from '../remote-module.types';

// Загружает один модуль по scope/module
export const loadRemoteModule = async <T>(scope: string, module: string): Promise<T | null> => {
  try {
    const remote = await loadRemote<T>(`${scope}${module}`);
    if (!remote) {
      throw new Error(`Module "${module}" returned null or undefined`);
    }
    return remote;
  }
  catch (error) {
    console.warn(`⚠️ Failed to load ${scope}/${module}:`, error);
    return null;
  }
};

// Загружает маршрут из модуля (ожидается объект с RouteObject'ами)
const loadRemoteRoute = async (scope: string, routePath = '/remoteRoute'): Promise<RouteObject[]> => {
  const module = await loadRemoteModule<Record<string, RouteObject>>(scope, routePath);
  if (!module) {
    return [];
  }

  return Object.values(module).filter(Boolean);
};

// Загружает маршруты всех ремоутов
export const loadAllRemoteRoutes = async (remotes: RemoteModule[], routeSuffix = '/remoteRoute') => {
  if (!remotes.length) {
    return [];
  }

  const routePromises = remotes.map((remote) => loadRemoteRoute(remote.name, routeSuffix));
  const results = await Promise.allSettled(routePromises);

  return results
    .filter((res): res is PromiseFulfilledResult<RouteObject[]> => res.status === 'fulfilled')
    .flatMap((res) => res.value);
};

// Основная функция инициализации — регистрирует ремоуты и загружает их маршруты
export const initAndLoadAllRemoteRoutes = async (): Promise<RouteObject[]> => {
  try {
    const remoteConfig = await loadRemoteConfig();
    registerRemotes(remoteConfig);

    return await loadAllRemoteRoutes(remoteConfig);
  }
  catch (error) {
    console.error('❌ Failed to initialize remote routes:', error);
    return [];
  }
};
