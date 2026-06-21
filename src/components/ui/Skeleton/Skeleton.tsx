import type { CSSProperties, HTMLAttributes } from 'react';
import styles from './Skeleton.module.css';

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  width?: CSSProperties['width'];
  height?: CSSProperties['height'];
  radius?: CSSProperties['borderRadius'];
  circle?: boolean;
}

export default function Skeleton({
  width = '100%',
  height = 16,
  radius = 16,
  circle = false,
  className = '',
  style = {},
  ...props
}: SkeletonProps) {
  return (
    <div
      className={`${styles.skeleton} ${className}`}
      style={{
        width,
        height,
        borderRadius: circle ? '50%' : radius,
        ...style,
      }}
      {...props}
    ></div>
  );
}
