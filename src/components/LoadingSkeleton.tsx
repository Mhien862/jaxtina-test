import React from 'react';
import { Card, Skeleton, Space } from 'antd';

interface LoadingSkeletonProps {
  count?: number;
}

export const CourseCardSkeleton: React.FC = () => {
  return (
    <Card
      hoverable
      style={{ height: '100%' }}
      cover={
        <Skeleton.Image
          active
          style={{ width: '100%', height: '200px' }}
        />
      }
    >
      <Skeleton active paragraph={{ rows: 3 }} />
    </Card>
  );
};

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({ count = 9 }) => {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '24px',
        padding: '24px 0',
      }}
    >
      {Array.from({ length: count }).map((_, index) => (
        <CourseCardSkeleton key={index} />
      ))}
    </div>
  );
};

export const DetailSkeleton: React.FC = () => {
  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      <Skeleton.Image active style={{ width: '100%', height: '400px' }} />
      <Skeleton active paragraph={{ rows: 6 }} />
    </Space>
  );
};

