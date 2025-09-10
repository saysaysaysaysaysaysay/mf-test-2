import { useMemo } from 'react';
import { Outlet, useMatches } from 'react-router';

import { useTitle } from '@shared/hooks/useTitle';
import { UIMatch } from '@shared/types/UIMatch';

export const Root = () => {
  const matches = useMatches() as UIMatch[];
  const title = useMemo(() => {
    const matchesWithTitle = matches.filter((match) => Boolean(match.handle?.getTitle));
    const lastMatchWithTitle = matchesWithTitle.length > 1
      ? matchesWithTitle[matchesWithTitle.length - 1]
      : undefined;

    return lastMatchWithTitle?.handle?.getTitle
      ? lastMatchWithTitle.handle.getTitle(lastMatchWithTitle)
      : undefined;
  }, [matches]);

  useTitle(title);

  return <Outlet />;
};
