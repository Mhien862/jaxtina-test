import React from 'react';
import { Progress } from 'antd';

interface ProgressBarProps {
  percent: number;
  showInfo?: boolean;
  size?: 'small' | 'default';
  strokeColor?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  percent,
  showInfo = true,
  size = 'default',
  strokeColor,
}) => {
  return (
    <Progress
      percent={percent}
      showInfo={showInfo}
      size={size}
      strokeColor={strokeColor}
      status="active"
    />
  );
};

