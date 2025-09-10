import Exit from '@ff/icons/lib/Exit';
import Dropdown from '@ff/ui-kit/lib/esm/components/Dropdown';
import Menu, { MenuItem } from '@ff/ui-kit/lib/esm/components/Menu';
import SystemName from '@ff/ui-kit/lib/esm/components/SystemName';
import Typography from '@ff/ui-kit/lib/esm/components/Typography';
import UserAvatar from '@ff/ui-kit/lib/esm/components/UserAvatar';
import UserProfile from '@ff/ui-kit/lib/esm/components/UserProfile';
import { useState, FC } from 'react';
import { useAuth } from 'react-oidc-context';

import fnsLogo from './assets/fnsLogo.svg';
import userAvatar from './assets/user.png';
import classes from './Header.module.css';

export const Header = () => {
  const auth = useAuth();

  const MenuComponent: FC<{ onClick: () => void }> = ({ onClick }) => (
    <Menu onClick={onClick}>
      <MenuItem onClick={() => auth.signoutRedirect()} startAdornment={<Exit />}>
        Выйти
      </MenuItem>
    </Menu>
  );

  const [isOpen, setIsOpen] = useState(false);

  const onOpen = () => {
    setIsOpen(true);
  };

  const onClose = () => {
    setIsOpen(false);
  };

  const onClick = () => {
    onClose();
  };

  return (
    <header className={classes.header}>
      <SystemName logo={fnsLogo}>
        <Typography fontWeight="bold">Единая панель администратора</Typography>
        <Typography size="small">Федеральная налоговая служба</Typography>
      </SystemName>
      <Dropdown
        className={classes.dropdown}
        content={<MenuComponent onClick={onClick} />}
        onClose={onClose}
        onOpen={onOpen}
        open={isOpen}
        trigger="click"
      >
        <UserProfile
          onClick={onOpen}
          userDetails="Инспектор"
          userName={auth.user?.profile.name ?? ''}
        >
          <UserAvatar imageUrl={userAvatar} />
        </UserProfile>
      </Dropdown>
    </header>
  );
};
