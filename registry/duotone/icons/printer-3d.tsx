import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Printer3d({ size = 24, ...props }: IconProps) {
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
      <path d="M2 4L8 4M16 4L22 4M6 18L18 18M4 22L20 22" strokeOpacity="0.4"/>
      <path d="M7 2.5C7 1.6716 7.6716 1 8.5 1L15.5 1C16.3284 1 17 1.6716 17 2.5L17 6.7929C17 7.1907 16.842 7.5722 16.5607 7.8536L13.8536 10.5607C13.5722 10.842 13.1907 11 12.7929 11L11.2071 11C10.8093 11 10.4278 10.842 10.1464 10.5607L7.4393 7.8536C7.158 7.5722 7 7.1907 7 6.7929Z" fill="currentColor" stroke="none"/>
      <path d="M8 14L16 14"/>
    </svg>
  )
}
