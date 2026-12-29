import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function WineOff({ size = 24, ...props }: IconProps) {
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
      <path d="M6.459 6.459L5.276 9.76C4.586 11.68 5.219 13.84 6.834 15.07C7.628 15.67 8.593 16 9.586 16L14.414 16C14.8822 16 15.3446 15.9265 15.7858 15.7858M18.0407 14.1949C18.9867 12.9542 19.2709 11.2817 18.724 9.76L15.943 2L8.057 2L7.5831 3.3223M12 16L12 22M12 22L8.043 22M12 22L15.957 22M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
