import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorTriangleCursor({ size = 24, ...props }: IconProps) {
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
      <path d="M7 4.5L17 4.5M4.5 7L4.5 17" strokeOpacity="0.4"/>
      <path d="M3 1L6 1C7.1046 1 8 1.8954 8 3L8 6C8 7.1046 7.1046 8 6 8L3 8C1.8954 8 1 7.1046 1 6L1 3C1 1.8954 1.8954 1 3 1ZM18 1L21 1C22.1046 1 23 1.8954 23 3L23 6C23 7.1046 22.1046 8 21 8L18 8C16.8954 8 16 7.1046 16 6L16 3C16 1.8954 16.8954 1 18 1ZM3 16L6 16C7.1046 16 8 16.8954 8 18L8 21C8 22.1046 7.1046 23 6 23L3 23C1.8954 23 1 22.1046 1 21L1 18C1 16.8954 1.8954 16 3 16ZM18.4143 14.2952L22.1024 15.5231C22.6759 15.714 22.9809 16.2272 22.9987 16.7201C23.0164 17.213 22.7491 17.7468 22.1907 17.9785L19.2857 19.1837L17.8501 22.245C17.5973 22.7837 17.0633 23.0293 16.5761 22.9975C16.0889 22.9657 15.5913 22.6529 15.4107 22.0859L13.0623 14.7095C12.9 14.1999 13.0677 13.697 13.3908 13.3781C13.714 13.0592 14.219 12.8983 14.7265 13.0674L18.4143 14.2952Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
