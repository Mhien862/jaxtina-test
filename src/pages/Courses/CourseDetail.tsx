import React, { useState, useEffect } from 'react';
import {
  Layout,
  Typography,
  Space,
  Tag,
  Card,
  Divider,
  Empty,
  Button as AntButton,
  Badge,
} from 'antd';
import { ArrowLeftOutlined, BookOutlined } from '@ant-design/icons';
import { useParams, useNavigate } from 'react-router-dom';
import { Course } from '@/types';
import { courseService } from '@/services/courseService';
import { LessonItem } from '@/components/LessonItem';
import { ProgressBar } from '@/components/ProgressBar';
import { DetailSkeleton } from '@/components/LoadingSkeleton';
import { useProgress } from '@/hooks/useProgress';
import { colors } from '@/theme/colors';
import { ROUTES } from '@/lib/constants';

const { Content } = Layout;
const { Title, Text, Paragraph } = Typography;

export const CourseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const { getCourseProgress, getCourseStatus } = useProgress();

  useEffect(() => {
    const fetchCourse = async () => {
      if (!id) return;

      setLoading(true);
      try {
        const courseData = await courseService.getCourseById(id);
        setCourse(courseData);
      } catch (error) {
        console.error('Error fetching course:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  if (loading) {
    return (
      <Content style={{ padding: '24px', minHeight: 'calc(100vh - 64px)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <DetailSkeleton />
        </div>
      </Content>
    );
  }

  if (!course) {
    return (
      <Content style={{ padding: '24px', minHeight: 'calc(100vh - 64px)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Empty description="Course not found">
            <AntButton type="primary" onClick={() => navigate(ROUTES.COURSES)}>
              Back to Courses
            </AntButton>
          </Empty>
        </div>
      </Content>
    );
  }

  const progress = getCourseProgress(course.id, course.totalLessons);
  const status = getCourseStatus(course.id, course.totalLessons);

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
    <Content
      style={{
        padding: '24px',
        minHeight: 'calc(100vh - 64px)',
        background: '#f5f5f5',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          {/* Back Button */}
          <AntButton
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate(ROUTES.COURSES)}
            size="large"
          >
            Back to Courses
          </AntButton>

          {/* Course Cover */}
          <Card
            cover={
              <div
                style={{
                  width: '100%',
                  paddingTop: '42.85%', // 21:9 aspect ratio for header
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
          >
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              <Space wrap>
                <Tag color={getLevelColor(course.level)}>{course.level}</Tag>
                <Tag color={getTypeColor(course.kindOfCourse)}>{course.kindOfCourse}</Tag>
                <Badge
                  status={getStatusColor(status) as any}
                  text={getStatusText(status)}
                />
              </Space>

              <Title level={2} style={{ margin: 0 }}>
                {course.title}
              </Title>

              <Space>
                <BookOutlined />
                <Text strong>{course.totalLessons} Lessons</Text>
              </Space>

              <div>
                <Text type="secondary" style={{ display: 'block', marginBottom: '8px' }}>
                  Course Progress: {progress}%
                </Text>
                <ProgressBar percent={progress} />
              </div>

              <Divider />

              <div>
                <Title level={4}>About This Course</Title>
                <Paragraph>{course.description}</Paragraph>
              </div>
            </Space>
          </Card>

          {/* Lessons List */}
          <Card>
            <Title level={3} style={{ marginBottom: '24px' }}>
              Course Lessons
            </Title>
            {course.lessons && course.lessons.length > 0 ? (
              course.lessons.map((lesson) => (
                <LessonItem key={lesson.id} lesson={lesson} courseId={course.id} />
              ))
            ) : (
              <Empty description="No lessons available" />
            )}
          </Card>
        </Space>
      </div>
    </Content>
  );
};

