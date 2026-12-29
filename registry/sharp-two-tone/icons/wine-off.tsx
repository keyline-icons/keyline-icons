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
      <path d="M16.5661 16.5661C15.89 16.85 15.1602 17 14.418 17L13.004 17L13.004 21L15.961 21L15.961 23L8.047 23L8.047 21L11.004 21L11.004 17L9.59 17C8.378 17 7.199 16.6 6.232 15.87C4.267 14.37 3.503 11.75 4.339 9.42L5.6805 5.6805ZM6.646 2.9892L7.148 1.59C7.321 1.27 7.692 1 8.062 1L15.946 1C16.368 1 16.745 1.26 16.888 1.66L19.669 9.42L19.742 9.64C20.3297 11.5195 19.9064 13.5485 18.6724 15.0155Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M6.459 6.459L5.276 9.76C4.586 11.68 5.219 13.84 6.834 15.07C7.628 15.67 8.593 16 9.586 16L14.414 16C14.8822 16 15.3446 15.9265 15.7858 15.7858M12 16L12 22M12 22L8.043 22M12 22L15.957 22M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
