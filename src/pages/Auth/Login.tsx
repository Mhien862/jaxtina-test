import { useState, useEffect } from 'react';
import { Form, Input, Card, Typography, Space, Alert, message } from 'antd';
import { LockOutlined, MailOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/Custom/Button';
import { useAuth } from '@/hooks/useAuth';
import { validateEmail, validatePassword } from '@/utils/validators';
import { ROUTES } from '@/lib/constants';
import styles from './Login.module.css';

const { Title, Text } = Typography;

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated, loading } = useAuth();
  const [error, setError] = useState<string>('');
  const [form] = Form.useForm();

  useEffect(() => {
    if (isAuthenticated) {
      navigate(ROUTES.COURSES);
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (values: { email: string; password: string }) => {
    setError('');
    try {
      await login(values);
      message.success('Login successful!');
      navigate(ROUTES.COURSES);
    } catch (err) {
      setError('Invalid email or password. Please try again.');
    }
  };

  return (
    <div className={styles.container}>
      <Card className={styles.card}>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <div className={styles.header}>
            <Title level={2} className={styles.title}>
              Welcome Back
            </Title>
            <Text type="secondary" className={styles.subtitle}>
              Sign in to continue learning
            </Text>
          </div>

          {error && (
            <Alert message={error} type="error" showIcon closable onClose={() => setError('')} />
          )}

          <Form
            form={form}
            name="login"
            onFinish={handleSubmit}
            layout="vertical"
            size="large"
            autoComplete="off"
          >
            <Form.Item
              name="email"
              label="Email"
              rules={[
                { required: true, message: 'Email is required' },
                {
                  validator: (_, value) => {
                    if (!value || validateEmail(value)) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('Please enter a valid email address'));
                  },
                },
              ]}
            >
              <Input
                prefix={<MailOutlined />}
                placeholder="Enter your email"
                autoComplete="email"
              />
            </Form.Item>

            <Form.Item
              name="password"
              label="Password"
              rules={[
                { required: true, message: 'Password is required' },
                {
                  validator: (_, value) => {
                    if (!value || validatePassword(value)) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('Password must be at least 6 characters'));
                  },
                },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Enter your password"
                autoComplete="current-password"
              />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" loading={loading} block size="large">
                Sign In
              </Button>
            </Form.Item>
          </Form>

          <div className={styles.demo}>
            <Text type="secondary" className={styles.demoLabel}>
              Demo Credentials:
            </Text>
            <Text code className={styles.demoCode}>
              emilys@example.com / emilyspass
            </Text>
          </div>
        </Space>
      </Card>
    </div>
  );
};
