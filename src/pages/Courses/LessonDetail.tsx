import React, { useState, useEffect } from 'react';
import {
  Layout,
  Typography,
  Space,
  Card,
  Empty,
  Button as AntButton,
  Badge,
  Tag,
  Divider,
  message,
} from 'antd';
import {
  ArrowLeftOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';
import { useParams, useNavigate } from 'react-router-dom';
import { Lesson } from '@/types';
import { courseService } from '@/services/courseService';
import { DetailSkeleton } from '@/components/LoadingSkeleton';
import { useProgress } from '@/hooks/useProgress';
import { Button } from '@/components/Custom/Button';

const { Content } = Layout;
const { Title, Text, Paragraph } = Typography;

export const LessonDetail: React.FC = () => {
  const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const { getLessonStatus, updateLessonStatus } = useProgress();

  useEffect(() => {
    const fetchLesson = async () => {
      if (!courseId || !lessonId) return;

      setLoading(true);
      try {
        const lessonData = await courseService.getLessonById(courseId, lessonId);
        setLesson(lessonData);
        
        // Mark as in-progress if not started
        const currentStatus = getLessonStatus(courseId, lessonId);
        if (currentStatus === 'not-started') {
          updateLessonStatus(courseId, lessonId, 'in-progress');
        }
      } catch (error) {
        console.error('Error fetching lesson:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLesson();
  }, [courseId, lessonId]);

  const handleMarkAsCompleted = () => {
    if (!courseId || !lessonId) return;

    updateLessonStatus(courseId, lessonId, 'completed');
    message.success('Lesson marked as completed!');
  };

  const handleBackToCourse = () => {
    navigate(`/courses/${courseId}`);
  };

  if (loading) {
    return (
      <Content style={{ padding: '24px', minHeight: 'calc(100vh - 64px)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <DetailSkeleton />
        </div>
      </Content>
    );
  }

  if (!lesson) {
    return (
      <Content style={{ padding: '24px', minHeight: 'calc(100vh - 64px)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <Empty description="Lesson not found">
            <AntButton type="primary" onClick={handleBackToCourse}>
              Back to Course
            </AntButton>
          </Empty>
        </div>
      </Content>
    );
  }

  const status = getLessonStatus(courseId!, lessonId!);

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
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          {/* Back Button */}
          <AntButton
            icon={<ArrowLeftOutlined />}
            onClick={handleBackToCourse}
            size="large"
          >
            Back to Course
          </AntButton>

          {/* Lesson Content */}
          <Card>
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              <Space wrap>
                <Badge
                  count={`Lesson ${lesson.order}`}
                  style={{ backgroundColor: '#1890ff' }}
                />
                <Tag color={getStatusColor(status)}>{getStatusText(status)}</Tag>
              </Space>

              <Title level={2} style={{ margin: 0 }}>
                {lesson.title}
              </Title>

              <Space>
                <ClockCircleOutlined />
                <Text strong>{lesson.duration} minutes</Text>
              </Space>

              <Divider />

              {/* Video Player Placeholder */}
              <div
                style={{
                  width: '100%',
                  paddingTop: '56.25%', // 16:9 aspect ratio
                  position: 'relative',
                  background: '#000',
                  borderRadius: '8px',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                  }}
                >
                  <Space direction="vertical" align="center">
                    <CheckCircleOutlined style={{ fontSize: '64px' }} />
                    <Text style={{ color: '#fff', fontSize: '16px' }}>
                      Video Player Placeholder
                    </Text>
                    <Text style={{ color: '#bfbfbf', fontSize: '14px' }}>
                      {lesson.url}
                    </Text>
                  </Space>
                </div>
              </div>

              <Divider />

              <div>
                <Title level={4}>Lesson Description</Title>
                <Paragraph style={{ fontSize: '16px', lineHeight: '1.8' }}>
                  {lesson.description}
                </Paragraph>
              </div>

              <Divider />

              {/* Action Buttons */}
              <Space size="middle" style={{ width: '100%', justifyContent: 'center' }}>
                <Button
                  type="default"
                  size="large"
                  icon={<ArrowLeftOutlined />}
                  onClick={handleBackToCourse}
                >
                  Back to Course
                </Button>
                {status !== 'completed' && (
                  <Button
                    type="primary"
                    size="large"
                    icon={<CheckCircleOutlined />}
                    onClick={handleMarkAsCompleted}
                  >
                    Mark as Completed
                  </Button>
                )}
                {status === 'completed' && (
                  <Tag icon={<CheckCircleOutlined />} color="success" style={{ fontSize: '16px', padding: '8px 16px' }}>
                    Lesson Completed
                  </Tag>
                )}
              </Space>
            </Space>
          </Card>
        </Space>
      </div>
    </Content>
  );
};

