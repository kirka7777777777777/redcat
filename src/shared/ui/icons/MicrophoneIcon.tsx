import React from "react";

interface MicrophoneIconProps {
  width?: number;
  height?: number;
  className?: string;
}

export const MicrophoneIcon: React.FC<MicrophoneIconProps> = ({
  width = 19,
  height = 24,
  className = "",
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 19 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M9.0279 8.98333V10.7333H14.2546V10.955C14.2546 13.6617 12.0612 15.8667 9.36623 15.8667C6.65956 15.8667 4.46623 13.6617 4.46623 10.955V4.92333C4.46623 2.205 6.65956 0 9.36623 0C12.0146 0 14.1729 2.12333 14.2429 4.77167H10.2879V6.52167H14.2546V8.98333H9.0279Z"
      fill="currentColor"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M16.982 10.115V10.99C16.982 15.2122 13.5648 18.6468 9.36483 18.6468C5.166 18.6468 1.75 15.2122 1.75 10.99V10.115H0V10.99C0 15.8795 3.7345 19.9068 8.48867 20.3525V23.6297H10.2387V20.3525C14.9952 19.908 18.732 15.8807 18.732 10.99V10.115H16.982Z"
      fill="currentColor"
    />
  </svg>
);
