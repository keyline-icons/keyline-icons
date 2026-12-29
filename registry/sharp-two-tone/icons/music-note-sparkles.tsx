import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MusicNoteSparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M10 18C10 19.6569 8.6569 21 7 21C5.3431 21 4 19.6569 4 18C4 16.3431 5.3431 15 7 15C8.6569 15 10 16.3431 10 18ZM22 16C22 17.6569 20.6569 19 19 19C17.3431 19 16 17.6569 16 16C16 14.3431 17.3431 13 19 13C20.6569 13 22 14.3431 22 16Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M10 18C10 19.6569 8.6569 21 7 21C5.3431 21 4 19.6569 4 18C4 16.3431 5.3431 15 7 15C8.6569 15 10 16.3431 10 18ZM22 16C22 17.6569 20.6569 19 19 19C17.3431 19 16 17.6569 16 16C16 14.3431 17.3431 13 19 13C20.6569 13 22 14.3431 22 16ZM10 18L10 13M11.1644 4.8059L22 3L22 16"/>
      <path d="M5.5492 2.3739L6.4196 4.5804L8.6261 5.4508C8.8518 5.5397 9 5.7576 9 6C9 6.2424 8.8518 6.4603 8.6261 6.5492L6.4196 7.4196L5.5492 9.6261C5.4603 9.8518 5.2424 10 5 10C4.7576 10 4.5397 9.8518 4.4508 9.6261L3.5804 7.4196L1.3739 6.5492C1.1482 6.4603 1 6.2424 1 6C1 5.7576 1.1482 5.5397 1.3739 5.4508L3.5804 4.5804L4.4508 2.3739C4.5397 2.1482 4.7576 2 5 2C5.2424 2 5.4603 2.1482 5.5492 2.3739Z" fill="currentColor" stroke="none"/>
      <path d="M13.8433 8.2337L14.3873 9.6127L15.7663 10.1567C15.9074 10.2123 16 10.3485 16 10.5C16 10.6515 15.9074 10.7877 15.7663 10.8433L14.3873 11.3873L13.8433 12.7663C13.7877 12.9074 13.6515 13 13.5 13C13.3485 13 13.2123 12.9074 13.1567 12.7663L12.6127 11.3873L11.2337 10.8433C11.0926 10.7877 11 10.6515 11 10.5C11 10.3485 11.0926 10.2123 11.2337 10.1567L12.6127 9.6127L13.1567 8.2337C13.2123 8.0926 13.3485 8 13.5 8C13.6515 8 13.7877 8.0926 13.8433 8.2337Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
    </svg>
  )
}
