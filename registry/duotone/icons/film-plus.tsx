import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FilmPlus({ size = 24, ...props }: IconProps) {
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
      <path d="M14 12L20 12C20.5523 12 21 12.4477 21 13L21 19C21 21.2091 19.2091 23 17 23L5 23C2.7909 23 1 21.2091 1 19L1 7C1 4.7909 2.7909 3 5 3L9 3.0001C9.5497 3.0001 9.9958 3.4435 10 3.9922L10 4.0079C9.9958 4.554 9.5539 4.9959 9.0078 5.0001L8 5.0001L8 12.0001Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M8 14L14 14L14 21L8 21ZM3.5 7.5L5.5 7.5C5.7761 7.5 6 7.7239 6 8L6 9C6 9.2761 5.7761 9.5 5.5 9.5L3.5 9.5C3.2239 9.5 3 9.2761 3 9L3 8C3 7.7239 3.2239 7.5 3.5 7.5ZM3.5 12L5.5 12C5.7761 12 6 12.2239 6 12.5L6 13.5C6 13.7761 5.7761 14 5.5 14L3.5 14C3.2239 14 3 13.7761 3 13.5L3 12.5C3 12.2239 3.2239 12 3.5 12ZM3.5 16.5L5.5 16.5C5.7761 16.5 6 16.7239 6 17L6 18C6 18.2761 5.7761 18.5 5.5 18.5L3.5 18.5C3.2239 18.5 3 18.2761 3 18L3 17C3 16.7239 3.2239 16.5 3.5 16.5ZM16.5 16.5L18.5 16.5C18.7761 16.5 19 16.7239 19 17L19 18C19 18.2761 18.7761 18.5 18.5 18.5L16.5 18.5C16.2239 18.5 16 18.2761 16 18L16 17C16 16.7239 16.2239 16.5 16.5 16.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M19 2L19 8M16 5L22 5"/>
    </svg>
  )
}
