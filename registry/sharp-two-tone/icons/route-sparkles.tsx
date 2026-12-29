import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function RouteSparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M10 18C10 20.0711 8.0711 22 6 22C3.9289 22 2 20.0711 2 18C2 15.9289 3.9289 14 6 14C8.0711 14 10 15.9289 10 18Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M9 18C9 19.6569 7.6569 21 6 21C4.3431 21 3 19.6569 3 18C3 16.3431 4.3431 15 6 15C7.6569 15 9 16.3431 9 18ZM9 18L18 18L18 3M14.7071 6.2929L18 3L21.2929 6.2929"/>
      <path d="M6.5492 2.3739L7.4196 4.5804L9.6261 5.4508C9.8518 5.5397 10 5.7576 10 6C10 6.2424 9.8518 6.4603 9.6261 6.5492L7.4196 7.4196L6.5492 9.6261C6.4603 9.8518 6.2424 10 6 10C5.7576 10 5.5397 9.8518 5.4508 9.6261L4.5804 7.4196L2.3739 6.5492C2.1482 6.4603 2 6.2424 2 6C2 5.7576 2.1482 5.5397 2.3739 5.4508L4.5804 4.5804L5.4508 2.3739C5.5397 2.1482 5.7576 2 6 2C6.2424 2 6.4603 2.1482 6.5492 2.3739Z" fill="currentColor" stroke="none"/>
      <path d="M11.8433 8.2337L12.3873 9.6127L13.7663 10.1567C13.9074 10.2123 14 10.3485 14 10.5C14 10.6515 13.9074 10.7877 13.7663 10.8433L12.3873 11.3873L11.8433 12.7663C11.7877 12.9074 11.6515 13 11.5 13C11.3485 13 11.2123 12.9074 11.1567 12.7663L10.6127 11.3873L9.2337 10.8433C9.0926 10.7877 9 10.6515 9 10.5C9 10.3485 9.0926 10.2123 9.2337 10.1567L10.6127 9.6127L11.1567 8.2337C11.2123 8.0926 11.3485 8 11.5 8C11.6515 8 11.7877 8.0926 11.8433 8.2337Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
    </svg>
  )
}
