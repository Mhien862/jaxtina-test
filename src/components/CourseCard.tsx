import React from 'react';
import { Card, Tag, Space, Typography, Badge } from 'antd';
import { BookOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { Course } from '@/types';
import { ProgressBar } from './ProgressBar';
import { useProgress } from '@/hooks/useProgress';
import { colors } from '@/theme/colors';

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
          <div
            style={{
              width: '100%',
              paddingTop: '56.25%', // 16:9 aspect ratio
              position: 'relative',
              overflow: 'hidden',
              background: '#f0f0f0',
            }}
          >
            <img
              alt={course.title}
              src={course.thumbnail}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </div>
        }
        style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
        bodyStyle={{ flex: 1, display: 'flex', flexDirection: 'column' }}
      >
        <Space direction="vertical" size="small" style={{ width: '100%', flex: 1 }}>
          <Space wrap>
            <Tag color={getLevelColor(course.level)}>{course.level}</Tag>
            <Tag color={getTypeColor(course.kindOfCourse)}>{course.kindOfCourse}</Tag>
          </Space>

          <Title level={5} style={{ margin: 0, minHeight: '48px' }}>
            {course.title}
          </Title>

          <Text
            type="secondary"
            style={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              minHeight: '44px',
              lineHeight: '1.5',
            }}
          >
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
