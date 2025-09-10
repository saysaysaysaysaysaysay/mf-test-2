import UIKitBreadcrumbs from '@ff/ui-kit/lib/esm/components/Breadcrumbs';
import { FC, Fragment, useMemo } from 'react';
import { useMatches, Link } from 'react-router';

import { UIMatch } from '@shared/types/UIMatch';

export const Breadcrumbs: FC = () => {
  const matches = useMatches() as UIMatch[];

  const breadcrumbs = useMemo(
    () =>
      matches
        .map((match) =>
          match.handle?.getBreadcrumb
            ? match.handle.getBreadcrumb(match)
            : undefined,
        )
        .filter((breadcrumb) => breadcrumb !== undefined),
    [matches],
  );

  return (
    <UIKitBreadcrumbs>
      {breadcrumbs.map((breadcrumb, index) =>
        index === breadcrumbs.length - 1
          ? <Fragment key={breadcrumb.label}>{breadcrumb.label}</Fragment>
          : <Link key={breadcrumb.label} to={breadcrumb.path ?? ''}>{breadcrumb.label}</Link>,
      )}
    </UIKitBreadcrumbs>
  );
};
