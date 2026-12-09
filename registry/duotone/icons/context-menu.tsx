import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ContextMenu({ size = 24, ...props }: IconProps) {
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
      <path d="M15 7H18C19.6569 7 21 8.3431 21 10V18C21 19.6569 19.6569 21 18 21H10C8.3431 21 7 19.6569 7 18V15M11 12L17 12M11 16L17 16" strokeOpacity="0.4"/>
      <path d="M4.4108 11.0859L2.0623 3.7095C2.0214 3.5808 2.0005 3.4466 2.0005 3.3116C2.0005 2.5873 2.5877 2.0001 3.312 2.0001C3.4528 2.0001 3.5927 2.0228 3.7263 2.0673L11.1024 4.5231C11.6381 4.7014 11.9995 5.2027 11.9995 5.7673C11.9995 6.2974 11.6803 6.7754 11.1907 6.9785L8.2857 8.1837L6.85 11.245C6.6339 11.7059 6.1707 12.0003 5.6616 12.0003C5.09 12.0003 4.5842 11.6305 4.4108 11.0859Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
