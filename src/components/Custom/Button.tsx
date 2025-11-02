import React from 'react';
import { Button as AntButton, ButtonProps as AntButtonProps } from 'antd';

export interface CustomButtonProps extends AntButtonProps {
  children: React.ReactNode;
}

export const Button: React.FC<CustomButtonProps> = ({ children, ...props }) => {
  return (
    <AntButton {...props} style={{ minHeight: '44px', ...props.style }}>
      {children}
    </AntButton>
  );
};
