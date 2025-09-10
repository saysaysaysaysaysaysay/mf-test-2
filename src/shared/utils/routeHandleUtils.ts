import { BreadcrumbFn, TitleFn } from '@shared/types/UIMatch';

export const createBreadcrumbFn = (label?: string): BreadcrumbFn =>
  (match) => {
    if (label && match) {
      return { label, path: match.pathname };
    }

    if (match?.data?.breadcrumb?.label) {
      return { label: match.data.breadcrumb.label, path: match.pathname };
    }

    return { label: 'Untitled' };
  };

export const createTitleFn = (title?: string): TitleFn =>
  (match) => {
    if (title) {
      return title;
    }

    if (match?.data?.title) {
      return match.data.title;
    }

    return 'Untitled';
  };
