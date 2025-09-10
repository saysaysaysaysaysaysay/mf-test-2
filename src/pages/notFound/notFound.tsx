import Typography from '@ff/ui-kit/lib/esm/components/Typography';

import classes from './notFound.module.css';

export const Component = () => {
  return (
    <div className={classes.page}>
      <Typography.Title>Страница не найдена</Typography.Title>
      <Typography>
        Мы не смогли найти ресурс, который Вы запрашиваете.
      </Typography>
    </div>
  );
};

Component.displayName = 'NotFoundPage';
