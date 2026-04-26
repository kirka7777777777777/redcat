import React from "react";

interface CameraIconProps {
  width?: number;
  height?: number;
  className?: string;
}

export const CameraIcon: React.FC<CameraIconProps> = ({
  width = 27,
  height = 18,
  className = "",
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 27 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8.06167 6.07833H13.545V4.32833H8.06167V6.07833ZM0 17.2083H18.06V0H0V17.2083Z"
      fill="currentColor"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M19.5405 5.23938V11.6852L26.5335 16.7532V0.498044L19.5405 5.23938Z"
      fill="currentColor"
    />
  </svg>
);
