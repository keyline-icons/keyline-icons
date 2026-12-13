import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Spotlight({ size = 24, ...props }: IconProps) {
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
      <path d="M9.5619 2.6613C9.7048 2.2645 10.0811 2 10.5028 2L13.4972 2C13.9189 2 14.2952 2.2645 14.4381 2.6613L15.5181 5.6613C15.7527 6.3129 15.2698 7 14.5772 7L9.4228 7C8.7302 7 8.2473 6.3129 8.4819 5.6613L9.5619 2.6613ZM12 16C16.9707 16 21 17.3431 21 19C21 20.6569 16.9707 22 12 22C7.0293 22 3 20.6569 3 19C3 17.3431 7.0293 16 12 16ZM7.4 11L3.8432 17.7321M16.6 11L20.1568 17.7321"/>
    </svg>
  )
}
