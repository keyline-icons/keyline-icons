import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Turntable({ size = 24, ...props }: IconProps) {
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
      <path d="M19 2L5 2C3.9014 2 2.8943 2.4488 2.1716 3.1716C1.4488 3.8943 1 4.9014 1 6L1 18C1 19.0986 1.4488 20.1057 2.1716 20.8284C2.8943 21.5512 3.9014 22 5 22L19 22C20.0986 22 21.1057 21.5512 21.8284 20.8284C22.5512 20.1057 23 19.0986 23 18L23 6C23 4.9014 22.5512 3.8943 21.8284 3.1716C21.1057 2.4488 20.0986 2 19 2Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M5 3L19 3C20.6569 3 22 4.3431 22 6L22 18C22 19.6569 20.6569 21 19 21L5 21C3.3431 21 2 19.6569 2 18L2 6C2 4.3431 3.3431 3 5 3ZM14 13C14 15.2092 12.2092 17 10 17C7.7908 17 6 15.2092 6 13C6 10.7908 7.7908 9 10 9C12.2092 9 14 10.7908 14 13ZM17.5 7.5L17.0363 10.5143C16.9523 11.0598 16.5756 11.5151 16.0555 11.6998L13.9611 12.4433"/>
      <path d="M11 13C11 13.5523 10.5523 14 10 14C9.4477 14 9 13.5523 9 13C9 12.4477 9.4477 12 10 12C10.5523 12 11 12.4477 11 13ZM19 7.5C19 8.3285 18.3285 9 17.5 9C16.6716 9 16 8.3285 16 7.5C16 6.6716 16.6716 6 17.5 6C18.3285 6 19 6.6716 19 7.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
