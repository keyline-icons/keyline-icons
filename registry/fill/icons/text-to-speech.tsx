import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function TextToSpeech({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M11 5C11 4.4477 11.4477 4 12 4L19 4C21.2091 4 23 5.7909 23 8L23 19C23 21.2091 21.2091 23 19 23L8 23C5.7909 23 4 21.2091 4 19L4 13C4 12.4477 4.4477 12 5 12L10 12C10.5523 12 11 11.5523 11 11L11 5ZM10.5 14.5C10.5 13.9477 10.0523 13.5 9.5 13.5C8.9477 13.5 8.5 13.9477 8.5 14.5L8.5 15.5C8.5 16.0523 8.9477 16.5 9.5 16.5C10.0523 16.5 10.5 16.0523 10.5 15.5L10.5 14.5ZM14.5 9.5C14.5 8.9477 14.0523 8.5 13.5 8.5C12.9477 8.5 12.5 8.9477 12.5 9.5L12.5 17.5C12.5 18.0523 12.9477 18.5 13.5 18.5C14.0523 18.5 14.5 18.0523 14.5 17.5L14.5 9.5ZM18.5 11.5C18.5 10.9477 18.0523 10.5 17.5 10.5C16.9477 10.5 16.5 10.9477 16.5 11.5L16.5 15.5C16.5 16.0523 16.9477 16.5 17.5 16.5C18.0523 16.5 18.5 16.0523 18.5 15.5L18.5 11.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M2 4L2 3C2 2.4477 2.4477 2 3 2L7 2C7.5523 2 8 2.4477 8 3L8 4M5 2L5 9M3.5 9L6.5 9"/>
    </svg>
  )
}
