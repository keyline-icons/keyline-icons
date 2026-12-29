import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ServerSparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M2 13L18 13C18.5523 13 19 13.4477 19 14L19 22C19 22.5523 18.5523 23 18 23L2 23C1.4477 23 1 22.5523 1 22L1 14C1 13.4477 1.4477 13 2 13Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M8 10L2 10L2 2L13 2"/>
      <path d="M7 6C7 6.5523 6.5523 7 6 7C5.4477 7 5 6.5523 5 6C5 5.4477 5.4477 5 6 5C6.5523 5 7 5.4477 7 6ZM7 18C7 18.5523 6.5523 19 6 19C5.4477 19 5 18.5523 5 18C5 17.4477 5.4477 17 6 17C6.5523 17 7 17.4477 7 18ZM11 18C11 18.5523 10.5523 19 10 19C9.4477 19 9 18.5523 9 18C9 17.4477 9.4477 17 10 17C10.5523 17 11 17.4477 11 18ZM19.5492 1.3739L20.4196 3.5804L22.6261 4.4508C22.8518 4.5397 23 4.7576 23 5C23 5.2424 22.8518 5.4603 22.6261 5.5492L20.4196 6.4196L19.5492 8.6261C19.4603 8.8518 19.2424 9 19 9C18.7576 9 18.5397 8.8518 18.4508 8.6261L17.5804 6.4196L15.3739 5.5492C15.1482 5.4603 15 5.2424 15 5C15 4.7576 15.1482 4.5397 15.3739 4.4508L17.5804 3.5804L18.4508 1.3739C18.5397 1.1482 18.7576 1 19 1C19.2424 1 19.4603 1.1482 19.5492 1.3739Z" fill="currentColor" stroke="none"/>
      <path d="M12.8433 6.2337L13.3873 7.6127L14.7663 8.1567C14.9074 8.2123 15 8.3485 15 8.5C15 8.6515 14.9074 8.7877 14.7663 8.8433L13.3873 9.3873L12.8433 10.7663C12.7877 10.9074 12.6515 11 12.5 11C12.3485 11 12.2123 10.9074 12.1567 10.7663L11.6127 9.3873L10.2337 8.8433C10.0926 8.7877 10 8.6515 10 8.5C10 8.3485 10.0926 8.2123 10.2337 8.1567L11.6127 7.6127L12.1567 6.2337C12.2123 6.0926 12.3485 6 12.5 6C12.6515 6 12.7877 6.0926 12.8433 6.2337Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
    </svg>
  )
}
