import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MusicSparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M9 18C9 19.6569 7.6569 21 6 21C4.3431 21 3 19.6569 3 18C3 16.3431 4.3431 15 6 15C7.6569 15 9 16.3431 9 18ZM21 16C21 17.6569 19.6569 19 18 19C16.3431 19 15 17.6569 15 16C15 14.3431 16.3431 13 18 13C19.6569 13 21 14.3431 21 16ZM9 18L9 14L9 13M12.1644 4.4726L13 4.3333L21 3L21 16"/>
      <path d="M6.5492 2.3739L7.4196 4.5804L9.6261 5.4508C9.8518 5.5397 10 5.7576 10 6C10 6.2424 9.8518 6.4603 9.6261 6.5492L7.4196 7.4196L6.5492 9.6261C6.4603 9.8518 6.2424 10 6 10C5.7576 10 5.5397 9.8518 5.4508 9.6261L4.5804 7.4196L2.3739 6.5492C2.1482 6.4603 2 6.2424 2 6C2 5.7576 2.1482 5.5397 2.3739 5.4508L4.5804 4.5804L5.4508 2.3739C5.5397 2.1482 5.7576 2 6 2C6.2424 2 6.4603 2.1482 6.5492 2.3739Z" fill="currentColor" stroke="none"/>
      <path d="M12.8433 7.7337L13.3873 9.1128L14.7663 9.6568C14.9074 9.7123 15 9.8485 15 10C15 10.1515 14.9074 10.2877 14.7663 10.3433L13.3873 10.8873L12.8433 12.2663C12.7877 12.4074 12.6515 12.5 12.5 12.5C12.3485 12.5 12.2123 12.4074 12.1568 12.2663L11.6128 10.8873L10.2337 10.3433C10.0926 10.2877 10 10.1515 10 10C10 9.8485 10.0926 9.7123 10.2337 9.6568L11.6128 9.1128L12.1568 7.7337C12.2123 7.5926 12.3485 7.5 12.5 7.5C12.6515 7.5 12.7877 7.5926 12.8433 7.7337Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
    </svg>
  )
}
