import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FilmMinus({ size = 24, ...props }: IconProps) {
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
      <path d="M8 11.0001L20 11C20.5523 11 21 11.4477 21 12L21 18C21 20.2091 19.2091 22 17 22L5 22C2.7909 22 1 20.2091 1 18L1 6C1 3.7909 2.7909 2 5 2L9 2.0001C9.5497 2.0001 9.9958 2.4435 10 2.9922L10 3.0079C9.9958 3.554 9.5539 3.9959 9.0078 4.0001L8 4.0001Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M8 13L14 13L14 20L8 20ZM3.5 6.5L5.5 6.5C5.7761 6.5 6 6.7239 6 7L6 8C6 8.2761 5.7761 8.5 5.5 8.5L3.5 8.5C3.2239 8.5 3 8.2761 3 8L3 7C3 6.7239 3.2239 6.5 3.5 6.5ZM3.5 11L5.5 11C5.7761 11 6 11.2239 6 11.5L6 12.5C6 12.7761 5.7761 13 5.5 13L3.5 13C3.2239 13 3 12.7761 3 12.5L3 11.5C3 11.2239 3.2239 11 3.5 11ZM3.5 15.5L5.5 15.5C5.7761 15.5 6 15.7239 6 16L6 17C6 17.2761 5.7761 17.5 5.5 17.5L3.5 17.5C3.2239 17.5 3 17.2761 3 17L3 16C3 15.7239 3.2239 15.5 3.5 15.5ZM16.5 15.5L18.5 15.5C18.7761 15.5 19 15.7239 19 16L19 17C19 17.2761 18.7761 17.5 18.5 17.5L16.5 17.5C16.2239 17.5 16 17.2761 16 17L16 16C16 15.7239 16.2239 15.5 16.5 15.5Z" fill="currentColor" stroke="none"/>
      <path d="M16 4L22 4"/>
    </svg>
  )
}
