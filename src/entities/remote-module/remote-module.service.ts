import { RemoteModule } from './remote-module.types';


class RemoteModuleService {
  async loadRemoteConfig(): Promise<RemoteModule[]> {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    return [
      {
        name: 'frontend-remote',
        entry: 'http://localhost:3001/frontend-remote-entry.js',
        type: 'module',
      },
    ];
  }
}

export const remoteModuleService = new RemoteModuleService();


