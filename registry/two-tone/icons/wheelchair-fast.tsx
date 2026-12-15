import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function WheelchairFast({ size = 24, ...props }: IconProps) {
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
      <path d="M16.6944 19.73C15.639 20.55 14.3386 21 13 21C9.6863 21 7 18.31 7 15C7 13.22 7.7725 11.63 9 10.53" strokeOpacity="0.4"/>
      <path d="M13 9V11M13 11V14C13 14.55 13.4477 15 14 15H17.8524C18.7061 15 19.4657 15.54 19.7435 16.35L21 20M13 11H17M3 4H8M3 8H5"/>
      <path d="M15 4C15 5.1 14.1046 6 13 6C11.8954 6 11 5.1 11 4C11 2.9 11.8954 2 13 2C14.1046 2 15 2.9 15 4Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
