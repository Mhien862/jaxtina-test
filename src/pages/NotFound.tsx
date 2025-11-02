import React from 'react';
import { Result } from 'antd';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/Custom/Button';
import { ROUTES } from '@/lib/constants';

export const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Result
        status="404"
        title="404"
        subTitle="Sorry, the page you visited does not exist."
        extra={
          <Button type="primary" size="large" onClick={() => navigate(ROUTES.COURSES)}>
            Back to Courses
          </Button>
        }
      />
    </div>
  );
};

