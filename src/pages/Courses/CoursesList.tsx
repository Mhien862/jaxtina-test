import React, { useState, useMemo } from 'react';
import {
  Layout,
  Input,
  Select,
  Space,
  Typography,
  Pagination,
  Empty,
  Row,
  Col,
  Card,
} from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { CourseCard } from '@/components/CourseCard';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { useCourses } from '@/hooks/useCourses';
import { PAGINATION, COURSE_LEVELS } from '@/lib/constants';

const { Content } = Layout;
const { Title, Text } = Typography;
const { Search } = Input;

export const CoursesList: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(PAGINATION.DEFAULT_PAGE);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('All');

  const { courses, loading, error, total } = useCourses({
    page: currentPage,
    limit: PAGINATION.PAGE_SIZE,
    search: searchTerm,
    level: selectedLevel,
  });

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleLevelChange = (value: string) => {
    setSelectedLevel(value);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const levelOptions = useMemo(() => {
    return [
      { value: 'All', label: 'All Levels' },
      ...COURSE_LEVELS.map((level) => ({
        value: level.value,
        label: level.label,
      })),
    ];
  }, []);

  return (
    <Content
      style={{
        padding: '24px',
        minHeight: 'calc(100vh - 64px)',
        background: '#f5f5f5',
      }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          {/* Header */}
          <Card>
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              <Title level={2} style={{ margin: 0 }}>
                Explore Courses
              </Title>
              <Text type="secondary">
                Discover the perfect course to enhance your skills
              </Text>

              {/* Search and Filter */}
              <Row gutter={[16, 16]}>
                <Col xs={24} md={16}>
                  <Search
                    placeholder="Search courses by name or description..."
                    allowClear
                    enterButton
                    size="large"
                    prefix={<SearchOutlined />}
                    onSearch={handleSearch}
                    onChange={(e) => {
                      if (!e.target.value) {
                        handleSearch('');
                      }
                    }}
                  />
                </Col>
                <Col xs={24} md={8}>
                  <Select
                    placeholder="Filter by level"
                    size="large"
                    style={{ width: '100%' }}
                    value={selectedLevel}
                    onChange={handleLevelChange}
                    options={levelOptions}
                  />
                </Col>
              </Row>

              {/* Results count */}
              <Text type="secondary">
                {loading ? 'Loading...' : `Found ${total} course${total !== 1 ? 's' : ''}`}
              </Text>
            </Space>
          </Card>

          {/* Error State */}
          {error && (
            <Card>
              <Empty description={error} />
            </Card>
          )}

          {/* Loading State */}
          {loading && <LoadingSkeleton count={PAGINATION.PAGE_SIZE} />}

          {/* Empty State */}
          {!loading && !error && courses.length === 0 && (
            <Card>
              <Empty
                description={
                  <Space direction="vertical">
                    <Text>No courses found</Text>
                    <Text type="secondary">
                      Try adjusting your search or filter criteria
                    </Text>
                  </Space>
                }
              />
            </Card>
          )}

          {/* Course Grid */}
          {!loading && !error && courses.length > 0 && (
            <>
              <Row gutter={[24, 24]}>
                {courses.map((course) => (
                  <Col xs={24} sm={12} lg={8} key={course.id}>
                    <CourseCard course={course} />
                  </Col>
                ))}
              </Row>

              {/* Pagination */}
              {total > PAGINATION.PAGE_SIZE && (
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: '32px' }}>
                  <Pagination
                    current={currentPage}
                    total={total}
                    pageSize={PAGINATION.PAGE_SIZE}
                    onChange={handlePageChange}
                    showSizeChanger={false}
                    showTotal={(total, range) =>
                      `${range[0]}-${range[1]} of ${total} courses`
                    }
                  />
                </div>
              )}
            </>
          )}
        </Space>
      </div>
    </Content>
  );
};

