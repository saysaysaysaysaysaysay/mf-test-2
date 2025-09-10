import { queryClient } from '@shared/queryClient';

import { remoteModuleService } from '../remote-module.service';

import { remoteModuleKeys } from './remote-module.keys';

export const loadRemoteConfig = () => {
  return queryClient.fetchQuery({
    queryKey: remoteModuleKeys.all(),
    queryFn: () => remoteModuleService.loadRemoteConfig(),
  });
};
