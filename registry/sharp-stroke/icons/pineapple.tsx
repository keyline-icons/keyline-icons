import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Pineapple({ size = 24, ...props }: IconProps) {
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
      <path d="M8 9.074C6.1238 10.3447 5 12.3439 5 14.7291C5 18.9052 6.8471 22 12 22C17.1529 22 19 18.9052 19 14.7291C19 12.3439 17.8762 10.3447 16 9.074M12 10.3868C10.5501 10.3868 9.0959 10.0217 8 9.074C6.666 7.9202 5.8513 5.552 5.0421 3.8183C7.1306 4.3022 7.7538 4.3654 9.5299 5.5243C10.1549 3.5987 10.7988 3.6054 12 2C13.2012 3.6054 13.8451 3.5987 14.4701 5.5243C16.2462 4.3654 16.8694 4.3022 18.9579 3.8183C18.1487 5.552 17.334 7.9202 16 9.074C14.9041 10.0217 13.4499 10.3868 12 10.3868ZM12 10.3868L5.2573 17.1958M12 10.3868L18.7427 17.1958M8.8646 13.553L16.0022 21.1022M15.1354 13.553L7.9978 21.1022"/>
    </svg>
  )
}
