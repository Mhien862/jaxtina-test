import React from 'react';
import { Card, Space, Typography, Tag, Badge } from 'antd';
import { ClockCircleOutlined, CheckCircleOutlined, PlayCircleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { Lesson, LessonStatus } from '@/types';
import { useProgress } from '@/hooks/useProgress';

const { Text, Title } = Typography;

interface LessonItemProps {
  lesson: Lesson;
  courseId: string;
}

export const LessonItem: React.FC<LessonItemProps> = ({ lesson, courseId }) => {
  const navigate = useNavigate();
  const { getLessonStatus } = useProgress();

  const status = getLessonStatus(courseId, lesson.id);

  const handleClick = () => {
    navigate(`/courses/${courseId}/lessons/${lesson.id}`);
  };

  const getStatusIcon = (status: LessonStatus) => {
    switch (status) {
      case 'completed':
        return <CheckCircleOutlined style={{ color: '#52c41a', fontSize: '20px' }} />;
      case 'in-progress':
        return <PlayCircleOutlined style={{ color: '#1890ff', fontSize: '20px' }} />;
      default:
        return <PlayCircleOutlined style={{ color: '#d9d9d9', fontSize: '20px' }} />;
    }
  };

  const getStatusColor = (status: LessonStatus) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'in-progress':
        return 'processing';
      default:
        return 'default';
    }
  };

  const getStatusText = (status: LessonStatus) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'in-progress':
        return 'In Progress';
      default:
        return 'Not Started';
    }
  };

  return (
    <Card
      hoverable
      onClick={handleClick}
      style={{
        marginBottom: '16px',
        border: status === 'completed' ? '1px solid #52c41a' : undefined,
      }}
    >
      <Space style={{ width: '100%', justifyContent: 'space-between' }} align="start">
        <Space align="start">
          <div style={{ marginTop: '4px' }}>{getStatusIcon(status)}</div>
          <Space direction="vertical" size="small">
            <Space>
              <Badge
                count={lesson.order}
                style={{ backgroundColor: '#1890ff' }}
                overflowCount={999}
              />
              <Title level={5} style={{ margin: 0 }}>
                {lesson.title}
              </Title>
            </Space>
            <Space>
              <ClockCircleOutlined />
              <Text type="secondary">{lesson.duration} minutes</Text>
              <Tag color={getStatusColor(status)}>{getStatusText(status)}</Tag>
            </Space>
          </Space>
        </Space>
      </Space>
    </Card>
  );
};

