import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CakeSlice({ size = 24, ...props }: IconProps) {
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
      <path d="M10.8261 7.6479L1.536 12.5142C1.2065 12.6868 1 13.028 1 13.4L1 22C1 22.5523 1.4477 23 2 23L22 23C22.5523 23 23 22.5523 23 22L23 12.4C23 10.7833 22.1134 9.4511 21.0898 8.476C20.2975 7.7212 19.3743 7.1205 18.3677 6.7021C18.1238 4.8387 16.5299 3.4 14.6 3.4C12.5013 3.4 10.8 5.1013 10.8 7.2C10.8 7.3515 10.8089 7.501 10.8261 7.6479Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M17.4 7.2C17.4 8.7464 16.1464 10 14.6 10C13.0536 10 11.8 8.7464 11.8 7.2C11.8 5.6536 13.0536 4.4 14.6 4.4C16.1464 4.4 17.4 5.6536 17.4 7.2ZM11.9745 8.1752L2 13.4L2 22L22 22L22 12.4C22 11.158 21.3019 10.0592 20.4 9.2C19.5443 8.3848 18.5165 7.7721 17.3925 7.4069M14.6 4.4C14.774 4.0517 14.9746 3.7174 15.2 3.4C15.6965 2.7009 16.3511 2 17.2 2L18.2 2M2 13.4C2.5042 15.1506 4.1782 16.4 6 16.4C7.6742 16.4 8.3258 14 10 14C12.1137 14 12.4863 17.4 14.6 17.4C16.6695 17.4 16.9305 14 19 14C20.1583 14 21.257 14.5135 22 15.402"/>
    </svg>
  )
}
