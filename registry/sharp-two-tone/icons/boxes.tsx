import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Boxes({ size = 24, ...props }: IconProps) {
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
      <path d="M19.9472 11.1056L22.4472 12.3556C22.786 12.525 23 12.8712 23 13.25L23 18.618C23 19.0036 22.7782 19.3549 22.4301 19.5208L17.4301 21.9028C17.2957 21.9668 17.1488 22 17 22C16.8512 22 16.7043 21.9668 16.5699 21.9028L12 19.7257L7.4301 21.9028C7.2957 21.9668 7.1488 22 7 22C6.8512 22 6.7043 21.9668 6.5699 21.9028L1.5699 19.5208C1.2218 19.3549 1 19.0036 1 18.618L1 13.25C1 12.8712 1.214 12.525 1.5528 12.3556L6 10.132L6 5.382C6 4.9964 6.2218 4.6451 6.5699 4.4792L11.5699 2.0972C11.7043 2.0332 11.8512 2 12 2C12.1488 2 12.2957 2.0332 12.4301 2.0972L17.4301 4.4792C17.7782 4.6451 18 4.9964 18 5.382L18 10.132Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M12 3L17 5.382L17 10.75L22 13.25L22 18.618L17 21L12 18.618L7 21L2 18.618L2 13.25L7 10.75L7 5.382L12 3ZM7 5.382L12 7.882L17 5.382M12 7.882L12 18.618M7 10.75L12 13.25L17 10.75M2 13.25L7 15.75L12 13.25L17 15.75L22 13.25M7 15.75L7 21M17 15.75L17 21"/>
    </svg>
  )
}
