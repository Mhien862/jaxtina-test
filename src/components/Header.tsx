import React from 'react';
import { Layout, Space, Typography, Avatar, Dropdown } from 'antd';
import { UserOutlined, LogoutOutlined, BookOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/lib/constants';
import type { MenuProps } from 'antd';
import styles from './Header.module.css';

const { Header: AntHeader } = Layout;
const { Text } = Typography;

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.LOGIN);
  };

  const menuItems: MenuProps['items'] = [
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      onClick: handleLogout,
    },
  ];

  return (
    <AntHeader className={styles.header}>
      <div className={styles.logo} onClick={() => navigate(ROUTES.COURSES)}>
        <BookOutlined className={styles.logoIcon} />
        <Text strong className={styles.logoText}>
          Learning Platform
        </Text>
      </div>

      {isAuthenticated && user && (
        <Dropdown menu={{ items: menuItems }} placement="bottomRight">
          <Space className={styles.userMenu}>
            <Avatar icon={<UserOutlined />} className={styles.avatar} />
            <Text className={styles.userName}>
              {user.firstName} {user.lastName}
            </Text>
          </Space>
        </Dropdown>
      )}
    </AntHeader>
  );
};
