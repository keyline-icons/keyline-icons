import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Fence({ size = 24, ...props }: IconProps) {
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
      <path d="M4 13.5696L4 7.1392C4 6.9129 4.0768 6.6933 4.2178 6.5162L6.7178 3.377C6.9075 3.1388 7.1954 3 7.5 3C7.8046 3 8.0925 3.1388 8.2822 3.377L10.7822 6.5162C10.9232 6.6933 11 6.9129 11 7.1392L11 20C11 20.5523 10.5523 21 10 21L5 21C4.4477 21 4 20.5523 4 20ZM13 13.5696L13 7.1392C13 6.9129 13.0768 6.6933 13.2178 6.5162L15.7178 3.377C15.9075 3.1388 16.1954 3 16.5 3C16.8046 3 17.0925 3.1388 17.2822 3.377L19.7822 6.5162C19.9232 6.6933 20 6.9129 20 7.1392L20 20C20 20.5523 19.5523 21 19 21L14 21C13.4477 21 13 20.5523 13 20Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M5 20L5 7.1392L7.5 4L10 7.1392L10 20ZM14 20L14 7.1392L16.5 4L19 7.1392L19 20ZM1 9L5 9M10 9L14 9M19 9L23 9M1 15L5 15M10 15L14 15M19 15L23 15"/>
    </svg>
  )
}
