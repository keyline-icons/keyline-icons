import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SquareInset({ size = 24, ...props }: IconProps) {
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
      <path d="M2 6C2 3.7909 3.7909 2 6 2L18 2C20.2091 2 22 3.7909 22 6L22 18C22 20.2091 20.2091 22 18 22L6 22C3.7909 22 2 20.2091 2 18ZM7.0677 15.5181L4.5858 18L6 19.4142L8.4819 16.9323C8.6472 16.9764 8.8208 17 9 17L15 17C15.1792 17 15.3528 16.9764 15.5181 16.9323L18 19.4142L19.4142 18L16.9323 15.5181C16.9764 15.3528 17 15.1792 17 15L17 9C17 8.8208 16.9764 8.6472 16.9323 8.4819L19.4142 6L18 4.5858L15.5181 7.0677C15.3528 7.0236 15.1792 7 15 7L9 7C8.8208 7 8.6472 7.0236 8.4819 7.0677L6 4.5858L4.5858 6L7.0677 8.4819C7.0236 8.6472 7 8.8208 7 9L7 15C7 15.1792 7.0236 15.3528 7.0677 15.5181Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
      <path d="M9 9.5C9 9.2239 9.2239 9 9.5 9L14.5 9C14.7761 9 15 9.2239 15 9.5L15 14.5C15 14.7761 14.7761 15 14.5 15L9.5 15C9.2239 15 9 14.7761 9 14.5Z" fill="currentColor"/>
    </svg>
  )
}
