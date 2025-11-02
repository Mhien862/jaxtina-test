import React from 'react';
import { Card, Tag, Space, Typography, Badge } from 'antd';
import { BookOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { Course } from '@/types';
import { ProgressBar } from './ProgressBar';
import { useProgress } from '@/hooks/useProgress';
import { colors } from '@/theme/colors';
import styles from './CourseCard.module.css';

const { Text, Title } = Typography;

interface CourseCardProps {
  course: Course;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  const navigate = useNavigate();
  const { getCourseProgress, getCourseStatus } = useProgress();

  const progress = getCourseProgress(course.id, course.totalLessons);
  const status = getCourseStatus(course.id, course.totalLessons);

  const handleClick = () => {
    navigate(`/courses/${course.id}`);
  };

  const getLevelColor = (level: string) => {
    return colors.level[level as keyof typeof colors.level] || colors.primary;
  };

  const getTypeColor = (type: string) => {
    return colors.courseType[type as keyof typeof colors.courseType] || colors.primary;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'in-progress':
        return 'processing';
      default:
        return 'default';
    }
  };

  const getStatusText = (status: string) => {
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
    <Badge.Ribbon text={getStatusText(status)} color={getStatusColor(status)}>
      <Card
        hoverable
        onClick={handleClick}
        cover={
          <div className={styles.thumbnailWrapper}>
            <img alt={course.title} src={course.thumbnail} className={styles.thumbnail} />
          </div>
        }
        className={styles.card}
        bodyStyle={{ flex: 1, display: 'flex', flexDirection: 'column' }}
      >
        <Space direction="vertical" size="small" className={styles.content}>
          <Space wrap>
            <Tag color={getLevelColor(course.level)}>{course.level}</Tag>
            <Tag color={getTypeColor(course.kindOfCourse)}>{course.kindOfCourse}</Tag>
          </Space>

          <Title level={5} className={styles.title}>
            {course.title}
          </Title>

          <Text type="secondary" className={styles.description}>
            {course.description}
          </Text>

          <Space>
            <BookOutlined />
            <Text type="secondary">{course.totalLessons} lessons</Text>
          </Space>

          <ProgressBar percent={progress} size="small" />
        </Space>
      </Card>
    </Badge.Ribbon>
  );
};
