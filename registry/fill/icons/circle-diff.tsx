import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CircleDiff({ size = 24, ...props }: IconProps) {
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
      <path d="M12 1C18.0751 1 23 5.92487 23 12C23 18.0751 18.0751 23 12 23C5.92487 23 1 18.0751 1 12C1 5.92487 5.92487 1 12 1ZM13 11L15 11C15.5523 11 16 10.5523 16 10C16 9.4477 15.5523 9 15 9L13 9L13 7C13 6.4477 12.5523 6 12 6C11.4477 6 11 6.4477 11 7L11 9L9 9C8.4477 9 8 9.4477 8 10C8 10.5523 8.4477 11 9 11L11 11L11 13C11 13.5523 11.4477 14 12 14C12.5523 14 13 13.5523 13 13ZM9 16C8.4477 16 8 16.4477 8 17C8 17.5523 8.4477 18 9 18L15 18C15.5523 18 16 17.5523 16 17C16 16.4477 15.5523 16 15 16Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
