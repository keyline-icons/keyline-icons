import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function AxeBattle({ size = 24, ...props }: IconProps) {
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
      <path d="M12 5.5C14.4052 5.5 16.9108 4.6985 17.5 2.5C19.4981 3.6537 20 6.1452 20 8.5C20 10.8548 19.4981 13.3463 17.5 14.5C16.9108 12.3015 14.4052 11.5 12 11.5C9.5948 11.5 7.0892 12.3015 6.5 14.5C4.5019 13.3463 4 10.8548 4 8.5C4 6.1452 4.5019 3.6537 6.5 2.5C7.0892 4.6985 9.5948 5.5 12 5.5ZM12 1L12 5.5M12 11.5L12 23"/>
    </svg>
  )
}
