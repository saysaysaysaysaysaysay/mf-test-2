import Typography from '@ff/ui-kit/lib/Typography';

import classes from './remotePage.module.css';

export const Component = () => {
  return (
    <div className={classes.remotePage}>
      <Typography.Title>
        Я - ремоут приложение!
      </Typography.Title>
    </div>
  );
};

Component.displayName = 'MainPage';
