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
      <path d="M8 11.0001L20 11C20.5523 11 21 11.4477 21 12L21 18C21 20.2091 19.2091 22 17 22L5 22C2.7909 22 1 20.2091 1 18L1 6C1 3.7909 2.7909 2 5 2L9 2.0001C9.5497 2.0001 9.9958 2.4435 10 2.9922L10 3.0079C9.9958 3.554 9.5539 3.9959 9.0078 4.0001L8 4.0001ZM8 13L8 20L14 20L14 13ZM3.5 6.5C3.2239 6.5 3 6.7239 3 7L3 8C3 8.2761 3.2239 8.5 3.5 8.5L5.5 8.5C5.7761 8.5 6 8.2761 6 8L6 7C6 6.7239 5.7761 6.5 5.5 6.5ZM3.5 11C3.2239 11 3 11.2239 3 11.5L3 12.5C3 12.7761 3.2239 13 3.5 13L5.5 13C5.7761 13 6 12.7761 6 12.5L6 11.5C6 11.2239 5.7761 11 5.5 11ZM3.5 15.5C3.2239 15.5 3 15.7239 3 16L3 17C3 17.2761 3.2239 17.5 3.5 17.5L5.5 17.5C5.7761 17.5 6 17.2761 6 17L6 16C6 15.7239 5.7761 15.5 5.5 15.5ZM16.5 15.5C16.2239 15.5 16 15.7239 16 16L16 17C16 17.2761 16.2239 17.5 16.5 17.5L18.5 17.5C18.7761 17.5 19 17.2761 19 17L19 16C19 15.7239 18.7761 15.5 18.5 15.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M16 4L22 4"/>
    </svg>
  )
}
