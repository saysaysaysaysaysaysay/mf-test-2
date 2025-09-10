import { UIMatch as ReactRouterUIMatch } from 'react-router';

type Breadcrumb = {
  label: string;
  path?: string;
};

type Title = string;

export type BreadcrumbFn = (match?: UIMatch) => Breadcrumb;

export type TitleFn = (match?: UIMatch) => Title;

type Data = {
  breadcrumb?: Breadcrumb;
  title?: Title;
};

type Handle = {
  getBreadcrumb?: BreadcrumbFn;
  getTitle?: TitleFn;
};

export type UIMatch<D = Data, H = Handle> = ReactRouterUIMatch<D | undefined, H | undefined>;
