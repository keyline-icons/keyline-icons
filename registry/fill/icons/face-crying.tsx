import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FaceCrying({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M23 12C23 18.0753 18.0753 23 12 23C5.9247 23 1 18.0753 1 12C1 5.9247 5.9247 1 12 1C18.0753 1 23 5.9247 23 12ZM9.5 9L6.5 9C5.9477 9 5.5 9.4477 5.5 10C5.5 10.5523 5.9477 11 6.5 11L7 11L7 19.247C7 19.7993 7.4477 20.247 8 20.247C8.5523 20.247 9 19.7993 9 19.247L9 11L9.5 11C10.0523 11 10.5 10.5523 10.5 10C10.5 9.4477 10.0523 9 9.5 9ZM17.5 9L14.5 9C13.9477 9 13.5 9.4477 13.5 10C13.5 10.5523 13.9477 11 14.5 11L15 11L15 19.247C15 19.7993 15.4477 20.247 16 20.247C16.5523 20.247 17 19.7993 17 19.247L17 11L17.5 11C18.0523 11 18.5 10.5523 18.5 10C18.5 9.4477 18.0523 9 17.5 9ZM13 16.5C13 15.9477 12.5523 15.5 12 15.5C11.4477 15.5 11 15.9477 11 16.5C11 17.0523 11.4477 17.5 12 17.5C12.5523 17.5 13 17.0523 13 16.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
