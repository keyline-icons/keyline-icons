import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BookmarkSparkles({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M20 11L20 22L12 18.4223L4 22L4 2L11 2"/>
      <path d="M17.5492 1.3739L18.4196 3.5804L20.6261 4.4508C20.8518 4.5397 21 4.7576 21 5C21 5.2424 20.8518 5.4603 20.6261 5.5492L18.4196 6.4196L17.5492 8.6261C17.4603 8.8518 17.2424 9 17 9C16.7576 9 16.5397 8.8518 16.4508 8.6261L15.5804 6.4196L13.3739 5.5492C13.1482 5.4603 13 5.2424 13 5C13 4.7576 13.1482 4.5397 13.3739 4.4508L15.5804 3.5804L16.4508 1.3739C16.5397 1.1482 16.7576 1 17 1C17.2424 1 17.4603 1.1482 17.5492 1.3739Z" fill="currentColor" stroke="none"/>
      <path d="M10.3433 8.7337L10.8873 10.1127L12.2663 10.6567C12.4074 10.7123 12.5 10.8485 12.5 11C12.5 11.1515 12.4074 11.2877 12.2663 11.3433L10.8873 11.8873L10.3433 13.2663C10.2877 13.4074 10.1515 13.5 10 13.5C9.8485 13.5 9.7123 13.4074 9.6567 13.2663L9.1127 11.8873L7.7337 11.3433C7.5926 11.2877 7.5 11.1515 7.5 11C7.5 10.8485 7.5926 10.7123 7.7337 10.6567L9.1127 10.1127L9.6567 8.7337C9.7123 8.5926 9.8485 8.5 10 8.5C10.1515 8.5 10.2877 8.5926 10.3433 8.7337Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
    </svg>
  )
}
