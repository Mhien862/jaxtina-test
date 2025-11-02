import React from 'react';
import { Card, Space, Typography, Tag, Badge } from 'antd';
import { ClockCircleOutlined, CheckCircleOutlined, PlayCircleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { Lesson, LessonStatus } from '@/types';
import { useProgress } from '@/hooks/useProgress';
import styles from './LessonItem.module.css';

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
        return <CheckCircleOutlined className={styles.iconCompleted} />;
      case 'in-progress':
        return <PlayCircleOutlined className={styles.iconInProgress} />;
      default:
        return <PlayCircleOutlined className={styles.iconNotStarted} />;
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

  const cardClassName = status === 'completed' 
    ? `${styles.card} ${styles.cardCompleted}` 
    : styles.card;

  return (
    <Card hoverable onClick={handleClick} className={cardClassName}>
      <Space className={styles.content} align="start">
        <Space align="start">
          <div className={styles.statusIcon}>{getStatusIcon(status)}</div>
          <Space direction="vertical" size="small">
            <Space>
              <Badge
                count={lesson.order}
                style={{ backgroundColor: '#1890ff' }}
                overflowCount={999}
              />
              <Title level={5} className={styles.title}>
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
