import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Bulldozer({ size = 24, ...props }: IconProps) {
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
      <path d="M15.0004 11.5L6.25 11.5C3.9028 11.5 2 13.4028 2 15.75C2 18.0972 3.9028 20 6.25 20L17.6304 20M2 4L9.6 4M4 4L4 12.1444M8.6 4L9.6 7L15.841 7M17.0895 5C18.3263 5 19.5632 5 20.8 5L20.9879 5C21.1596 5 21.3192 5.088 21.4108 5.2332C21.5024 5.3784 21.5131 5.5604 21.4392 5.7153C20.5583 7.5618 20 9.5517 20 11.6C20 14.2806 20.6251 16.9312 21.9355 19.2544C22.0228 19.4092 22.0214 19.5987 21.9318 19.7522C21.8421 19.9056 21.6778 20 21.5 20C20.2207 20 18.9413 20 17.662 20C17.4891 20 17.3285 19.9107 17.2373 19.7638C15.7209 17.3228 15 14.4786 15 11.6C15 9.3772 15.5699 7.1933 16.653 5.256C16.7414 5.0979 16.9084 5 17.0895 5Z"/>
      <path d="M7.75 15.75C7.75 16.3023 7.3023 16.75 6.75 16.75C6.1977 16.75 5.75 16.3023 5.75 15.75C5.75 15.1977 6.1977 14.75 6.75 14.75C7.3023 14.75 7.75 15.1977 7.75 15.75ZM12.25 15.75C12.25 16.3023 11.8023 16.75 11.25 16.75C10.6977 16.75 10.25 16.3023 10.25 15.75C10.25 15.1977 10.6977 14.75 11.25 14.75C11.8023 14.75 12.25 15.1977 12.25 15.75Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
