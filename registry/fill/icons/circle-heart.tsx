import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CircleHeart({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M23 12C23 18.0751 18.0751 23 12 23C5.9249 23 1 18.0751 1 12C1 5.9249 5.9249 1 12 1C18.0751 1 23 5.9249 23 12ZM7.9337 14.3477C8.455 14.8746 9.0426 15.3723 9.6238 15.8471C10.2194 16.3336 10.7907 16.7823 11.3506 17.2604C11.5316 17.415 11.7619 17.5 12 17.5C12.2381 17.5 12.4684 17.415 12.6494 17.2604C13.2093 16.7823 13.7806 16.3336 14.3762 15.8471C14.9574 15.3723 15.545 14.8746 16.0663 14.3477C17.0976 13.3054 18 12.0193 18 10.375C18 9.2909 17.5399 8.3165 16.8132 7.6201C16.0874 6.9244 15.0907 6.5 14 6.5C13.2652 6.5 12.5938 6.6972 12 7.0372C11.4062 6.6972 10.7348 6.5 10 6.5C8.9093 6.5 7.9126 6.9244 7.1868 7.6201C6.4601 8.3165 6 9.2909 6 10.375C6 12.0193 6.9024 13.3054 7.9337 14.3477Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
