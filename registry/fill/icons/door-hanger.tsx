import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function DoorHanger({ size = 24, ...props }: IconProps) {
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
      <path d="M19 8L19 20C19 21.6569 17.6569 23 16 23L8 23C6.3431 23 5 21.6569 5 20L5 15.4811C5 14.4051 5.6885 13.4497 6.7095 13.1094L16.9999 9.6793L17 8C17 5.2386 14.7614 3 12 3C9.2386 3 7 5.2386 7 8C7 8.5523 6.5523 9 6 9C5.4477 9 5 8.5523 5 8C5 4.134 8.134 1 12 1C15.866 1 19 4.134 19 8ZM10 16.8C9.4477 16.8 9 17.2477 9 17.8C9 18.3523 9.4477 18.8 10 18.8L14 18.8C14.5523 18.8 15 18.3523 15 17.8C15 17.2477 14.5523 16.8 14 16.8Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
