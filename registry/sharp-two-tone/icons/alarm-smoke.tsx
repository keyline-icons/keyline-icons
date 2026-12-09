import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function AlarmSmoke({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12 2L21 2C21.5523 2 22 2.4477 22 3L22 4C22 6.3029 20.7973 8.324 18.9779 9.7391C17.1598 11.1532 14.6894 12 12 12C9.3106 12 6.8402 11.1532 5.0221 9.7391C3.2027 8.324 2 6.3029 2 4L2 3C2 2.4477 2.4477 2 3 2Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 3L21 3L21 4C21 7.866 16.9706 11 12 11C7.0294 11 3 7.866 3 4ZM7.7 22L7.7 21C7.7 19.8 6.3 19.2 6.3 18C6.3 16.8 7.7 16.2 7.7 15L7.7 14M12.7 22L12.7 21C12.7 19.8 11.3 19.2 11.3 18C11.3 16.8 12.7 16.2 12.7 15L12.7 14M17.7 22L17.7 21C17.7 19.8 16.3 19.2 16.3 18C16.3 16.8 17.7 16.2 17.7 15L17.7 14"/>
      <path d="M12 6C12.5523 6 13 6.4477 13 7C13 7.5523 12.5523 8 12 8C11.4477 8 11 7.5523 11 7C11 6.4477 11.4477 6 12 6Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
