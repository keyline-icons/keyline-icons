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
      <path d="M15.3292 10.1584C15.7515 9.9472 16.2485 9.9472 16.6708 10.1584L21.1708 12.4084C21.679 12.6624 22 13.1818 22 13.75L22 18.25C22 18.8182 21.679 19.3376 21.1708 19.5916L16.6708 21.8416C16.2485 22.0528 15.7515 22.0528 15.3292 21.8416L10.8292 19.5916C10.321 19.3376 10 18.8182 10 18.25L10 13.75C10 13.1818 10.321 12.6624 10.8292 12.4084L15.3292 10.1584ZM10.3 12.9729L16 15.8229L21.7 12.9729M16 15.8229L16 22M2 4L2 3C2 2.4477 2.4477 2 3 2L7 2C7.5523 2 8 2.4477 8 3L8 4M5 2L5 9M3.5 9L6.5 9"/>
    </svg>
  )
}
