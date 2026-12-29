import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Video2Sparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M17 7L22 4.5L22 13.5L17 11Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 12L2 3L17 3L17 15L11 15M17 7L22 4.5L22 13.5L17 11"/>
      <path d="M5.5492 14.3739L6.4196 16.5804L8.6261 17.4508C8.8518 17.5397 9 17.7576 9 18C9 18.2424 8.8518 18.4603 8.6261 18.5492L6.4196 19.4196L5.5492 21.6261C5.4603 21.8518 5.2424 22 5 22C4.7576 22 4.5397 21.8518 4.4508 21.6261L3.5804 19.4196L1.3739 18.5492C1.1482 18.4603 1 18.2424 1 18C1 17.7576 1.1482 17.5397 1.3739 17.4508L3.5804 16.5804L4.4508 14.3739C4.5397 14.1482 4.7576 14 5 14C5.2424 14 5.4603 14.1482 5.5492 14.3739Z" fill="currentColor" stroke="none"/>
      <path d="M8.8433 9.2337L9.3873 10.6127L10.7663 11.1567C10.9074 11.2123 11 11.3485 11 11.5C11 11.6515 10.9074 11.7877 10.7663 11.8433L9.3873 12.3873L8.8433 13.7663C8.7877 13.9074 8.6515 14 8.5 14C8.3485 14 8.2123 13.9074 8.1567 13.7663L7.6127 12.3873L6.2337 11.8433C6.0926 11.7877 6 11.6515 6 11.5C6 11.3485 6.0926 11.2123 6.2337 11.1567L7.6127 10.6127L8.1567 9.2337C8.2123 9.0926 8.3485 9 8.5 9C8.6515 9 8.7877 9.0926 8.8433 9.2337Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
    </svg>
  )
}
