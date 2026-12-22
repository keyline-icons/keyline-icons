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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M17.4 7.2C17.4 8.7464 16.1464 10 14.6 10C13.0536 10 11.8 8.7464 11.8 7.2C11.8 5.6536 13.0536 4.4 14.6 4.4C16.1464 4.4 17.4 5.6536 17.4 7.2ZM11.9745 8.1752L2.268 13.2596C2.1032 13.3459 2 13.5165 2 13.7025L2 20C2 21.1046 2.8954 22 4 22L20 22C21.1046 22 22 21.1046 22 20L22 12.4C22 11.158 21.3019 10.0592 20.4 9.2C19.5443 8.3848 18.5165 7.7721 17.3925 7.4069M14.6 4.4C14.774 4.0517 14.9746 3.7174 15.2 3.4C15.6965 2.7009 16.3511 2.0743 17.2 2M2.0722 13.4437C2.5764 15.1943 4.1782 16.4 6 16.4C7.6742 16.4 8.3258 14 10 14C12.1137 14 12.4863 17.4 14.6 17.4C16.6695 17.4 16.9305 14 19 14C20.1583 14 21.257 14.5135 22 15.402"/>
    </svg>
  )
}
