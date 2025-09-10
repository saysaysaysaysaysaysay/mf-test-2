import Button from '@ff/ui-kit/lib/Button';
import Typography from '@ff/ui-kit/lib/esm/components/Typography';
import { useNavigate } from 'react-router';

import classes from './main.module.css';

export const Component = () => {
  const navigate = useNavigate();


  const handleNavigate = () => {
    void navigate('./remote-path');
  };

  return (
    <div className={classes.page}>
      <Typography.Title>Добро пожаловать!</Typography.Title>
      <Typography.Paragraph>
        Я - хост приложение!
      </Typography.Paragraph>
      <Button onClick={handleNavigate} type="primary" variant="outline">Перейти в ремоут приложение</Button>
    </div>
  );
};

Component.displayName = 'MainPage';
