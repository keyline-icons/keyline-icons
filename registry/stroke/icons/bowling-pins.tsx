import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BowlingPins({ size = 24, ...props }: IconProps) {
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
      <path d="M6.2 2C7.6733 2 8.9 3.1455 8.9 4.6C8.9 5.6405 8.2 6.5595 8.2 7.6L8.2 9.4C8.2 11.8416 10.4 13.7584 10.4 16.2C10.4 18.0376 9.9524 19.8444 9.0999 21.4655C8.927 21.7942 8.5862 22 8.2148 22L4.1852 22C3.8138 22 3.473 21.7942 3.3001 21.4655C2.4476 19.8444 2 18.0376 2 16.2C2 13.7584 4.2 11.8416 4.2 9.4L4.2 7.6C4.2 6.5595 3.5 5.6405 3.5 4.6C3.5 3.1455 4.7267 2 6.2 2ZM4.2 8.5L8.2 8.5M8.3113 10.3662C10.0133 8.6563 12.8925 8.7885 14.5743 7.047L15.8247 5.7522C16.5474 5.0037 16.6823 3.8564 17.4051 3.1079C18.4155 2.0616 20.0936 2.0897 21.1534 3.1132C22.2133 4.1367 22.2999 5.8128 21.2895 6.8591C20.5668 7.6075 19.4248 7.7824 18.702 8.5308L17.4516 9.8256C15.7556 11.582 16.0066 14.489 14.3105 16.2454C13.1142 17.4843 11.6538 18.4305 10.0434 19.0169M15.1995 6.3996L18.0768 9.1782"/>
    </svg>
  )
}
