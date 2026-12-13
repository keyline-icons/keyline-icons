import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function TextTo3d({ size = 24, ...props }: IconProps) {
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
      <path d="M14.882 9.2639C15.5858 8.912 16.4142 8.912 17.118 9.2639L21.618 11.5139C22.465 11.9374 23 12.8031 23 13.75L23 18.25C23 19.1969 22.465 20.0626 21.618 20.4861L17.118 22.7361C16.4142 23.088 15.5858 23.088 14.882 22.7361L10.382 20.4861C9.535 20.0626 9 19.1969 9 18.25L9 13.75C9 12.8031 9.535 11.9374 10.382 11.5139L14.882 9.2639Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M9.018 13.45C9.1178 12.6233 9.6254 11.8922 10.382 11.5139L14.882 9.2639C15.5858 8.912 16.4142 8.912 17.118 9.2639L21.618 11.5139C22.3746 11.8922 22.8822 12.6233 22.982 13.45L16.4472 16.7174C16.1657 16.8581 15.8343 16.8581 15.5528 16.7174L9.018 13.45Z" fill="currentColor" stroke="none"/>
      <path d="M2 4L2 3C2 2.4477 2.4477 2 3 2L7 2C7.5523 2 8 2.4477 8 3L8 4M5 2L5 9M3.5 9L6.5 9"/>
    </svg>
  )
}
