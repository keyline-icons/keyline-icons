import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SquareSlash2({ size = 24, ...props }: IconProps) {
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
      <path d="M20.2929 2.29289C20.6834 1.90237 21.3164 1.90237 21.707 2.29289C22.0974 2.68342 22.0975 3.31646 21.707 3.70696L3.70696 21.707C3.31646 22.0975 2.68342 22.0974 2.29289 21.707C1.90237 21.3164 1.90237 20.6834 2.29289 20.2929L20.2929 2.29289ZM21 17C21 19.2091 19.2091 21 17 21L7.23438 21L21 7.23438L21 17ZM3 16.75L3 7C3 4.7909 4.7909 3 7 3L16.75 3L3 16.75Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
