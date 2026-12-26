import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MessageSquareHeart({ size = 24, ...props }: IconProps) {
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
      <path d="M3 2L21 2C21.5523 2 22 2.4477 22 3L22 17C22 17.5523 21.5523 18 21 18L7.4142 18L3.7071 21.7071C3.5196 21.8946 3.2652 22 3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2ZM8.9982 11.8095C9.3683 12.1733 9.7822 12.5137 10.1825 12.8315C10.5973 13.1609 10.9806 13.4534 11.3612 13.7694C11.5407 13.9184 11.7667 14 12 14C12.2333 14 12.4593 13.9184 12.6388 13.7694C13.0194 13.4534 13.4027 13.1609 13.8175 12.8315C14.2178 12.5137 14.6317 12.1733 15.0018 11.8095C15.728 11.096 16.4286 10.1551 16.4286 8.9167C16.4286 8.0874 16.066 7.3498 15.5078 6.8297C14.9507 6.3108 14.193 6 13.3714 6C12.8729 6 12.4128 6.1167 12 6.3199C11.5872 6.1167 11.1271 6 10.6286 6C9.807 6 9.0493 6.3108 8.4922 6.8297C7.934 7.3498 7.5714 8.0874 7.5714 8.9167C7.5714 10.1551 8.272 11.096 8.9982 11.8095Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
