import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Gif({ size = 24, ...props }: IconProps) {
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
      <path d="M22 3C22.5523 3 23 3.4477 23 4L23 20C23 20.5523 22.5523 21 22 21L2 21C1.4477 21 1 20.5523 1 20L1 4C1 3.4477 1.4477 3 2 3L22 3ZM8.9658 8.8135C8.4852 7.9804 7.5043 7.5735 6.5752 7.8223C5.6462 8.0711 5.0002 8.9133 5 9.875L5 14.125C5 15.2986 5.9514 16.25 7.125 16.25C8.2986 16.25 9.25 15.2986 9.25 14.125L9.25 11.5996L7.75 11.5996L7.75 14.125C7.75 14.4702 7.4702 14.75 7.125 14.75C6.7798 14.75 6.5 14.4702 6.5 14.125L6.5 9.875C6.5002 9.5922 6.6907 9.3446 6.9639 9.2715C7.2368 9.1986 7.5246 9.3179 7.666 9.5625L7.7715 9.7451L8.4219 9.3711L9.0713 8.9961L8.9658 8.8135ZM11.25 7.75L11.25 16.25L12.75 16.25L12.75 7.75L11.25 7.75ZM15.5 7.75C15.0859 7.75 14.7501 8.0859 14.75 8.5L14.75 16.25L16.25 16.25L16.25 12.75L18.4502 12.75L18.4502 11.25L16.25 11.25L16.25 9.25L19 9.25L19 7.75L15.5 7.75Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
