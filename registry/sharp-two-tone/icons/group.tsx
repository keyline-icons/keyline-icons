import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Group({ size = 24, ...props }: IconProps) {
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
      <path d="M15 17L22 17C22.5523 17 23 16.5523 23 16L23 2C23 1.4477 22.5523 1 22 1L8 1C7.4477 1 7 1.4477 7 2L7 16C7 16.5523 7.4477 17 8 17Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M16 19L16 22L2 22L2 8L5 8M8 16L22 16L22 2L8 2L8 16Z"/>
      <path d="M14 11.5C14 12.3285 13.3285 13 12.5 13C11.6715 13 11 12.3285 11 11.5C11 10.6715 11.6715 10 12.5 10C13.3285 10 14 10.6715 14 11.5ZM19 6.5C19 7.3285 18.3285 8 17.5 8C16.6715 8 16 7.3285 16 6.5C16 5.6715 16.6715 5 17.5 5C18.3285 5 19 5.6715 19 6.5ZM19 11.5C19 12.3285 18.3285 13 17.5 13C16.6715 13 16 12.3285 16 11.5C16 10.6715 16.6715 10 17.5 10C18.3285 10 19 10.6715 19 11.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
