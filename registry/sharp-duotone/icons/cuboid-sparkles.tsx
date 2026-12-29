import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CuboidSparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M17 1L22 1C22.5523 1 23 1.4477 23 2L23 15C23 15.2652 22.8946 15.5196 22.7071 15.7071L17.7071 20.7071C17.5196 20.8946 17.2652 21 17 21Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 8L3 7C3 6.7348 3.1054 6.4804 3.2929 6.2929L8.2929 1.2929C8.4804 1.1054 8.7348 1 9 1L22 1C22.5523 1 23 1.4477 23 2L23 2.4142L17.7071 7.7071C17.5196 7.8946 17.2652 8 17 8Z" fill="currentColor" stroke="none"/>
      <path d="M4 13L4 7L17 7L17 20L11 20"/>
      <path d="M5.5492 15.3739L6.4196 17.5804L8.6261 18.4508C8.8518 18.5397 9 18.7576 9 19C9 19.2424 8.8518 19.4603 8.6261 19.5492L6.4196 20.4196L5.5492 22.6261C5.4603 22.8518 5.2424 23 5 23C4.7576 23 4.5397 22.8518 4.4508 22.6261L3.5804 20.4196L1.3739 19.5492C1.1482 19.4603 1 19.2424 1 19C1 18.7576 1.1482 18.5397 1.3739 18.4508L3.5804 17.5804L4.4508 15.3739C4.5397 15.1482 4.7576 15 5 15C5.2424 15 5.4603 15.1482 5.5492 15.3739Z" fill="currentColor" stroke="none"/>
      <path d="M9.8433 11.2337L10.3873 12.6127L11.7663 13.1567C11.9074 13.2123 12 13.3485 12 13.5C12 13.6515 11.9074 13.7877 11.7663 13.8433L10.3873 14.3873L9.8433 15.7663C9.7877 15.9074 9.6515 16 9.5 16C9.3485 16 9.2123 15.9074 9.1567 15.7663L8.6127 14.3873L7.2337 13.8433C7.0926 13.7877 7 13.6515 7 13.5C7 13.3485 7.0926 13.2123 7.2337 13.1567L8.6127 12.6127L9.1567 11.2337C9.2123 11.0926 9.3485 11 9.5 11C9.6515 11 9.7877 11.0926 9.8433 11.2337Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
    </svg>
  )
}
