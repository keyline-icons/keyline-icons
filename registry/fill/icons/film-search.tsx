import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FilmSearch({ size = 24, ...props }: IconProps) {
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
      <path d="M8 12.0001L20 12C20.5523 12 21 12.4477 21 13L21 19C21 21.2091 19.2091 23 17 23L5 23C2.7909 23 1 21.2091 1 19L1 7C1 4.7909 2.7909 3 5 3L9 3.0001C9.5497 3.0001 9.9958 3.4435 10 3.9922L10 4.0079C9.9958 4.554 9.5539 4.9959 9.0078 5.0001L8 5.0001ZM8 14L8 21L14 21L14 14ZM3.5 7.5C3.2239 7.5 3 7.7239 3 8L3 9C3 9.2761 3.2239 9.5 3.5 9.5L5.5 9.5C5.7761 9.5 6 9.2761 6 9L6 8C6 7.7239 5.7761 7.5 5.5 7.5ZM3.5 12C3.2239 12 3 12.2239 3 12.5L3 13.5C3 13.7761 3.2239 14 3.5 14L5.5 14C5.7761 14 6 13.7761 6 13.5L6 12.5C6 12.2239 5.7761 12 5.5 12ZM3.5 16.5C3.2239 16.5 3 16.7239 3 17L3 18C3 18.2761 3.2239 18.5 3.5 18.5L5.5 18.5C5.7761 18.5 6 18.2761 6 18L6 17C6 16.7239 5.7761 16.5 5.5 16.5ZM16.5 16.5C16.2239 16.5 16 16.7239 16 17L16 18C16 18.2761 16.2239 18.5 16.5 18.5L18.5 18.5C18.7761 18.5 19 18.2761 19 18L19 17C19 16.7239 18.7761 16.5 18.5 16.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M21 4.5C21 5.8807 19.8807 7 18.5 7C17.1193 7 16 5.8807 16 4.5C16 3.1193 17.1193 2 18.5 2C19.8807 2 21 3.1193 21 4.5ZM20.5 6.5L22 8"/>
    </svg>
  )
}
