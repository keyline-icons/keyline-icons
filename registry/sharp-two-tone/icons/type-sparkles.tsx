import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function TypeSparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M3 7L3 3L19 3L19 7M11 3L11 21M6 21L16 21"/>
      <path d="M18.5492 10.3739L19.4196 12.5804L21.6261 13.4508C21.8518 13.5397 22 13.7576 22 14C22 14.2424 21.8518 14.4603 21.6261 14.5492L19.4196 15.4196L18.5492 17.6261C18.4603 17.8518 18.2424 18 18 18C17.7576 18 17.5397 17.8518 17.4508 17.6261L16.5804 15.4196L14.3739 14.5492C14.1482 14.4603 14 14.2424 14 14C14 13.7576 14.1482 13.5397 14.3739 13.4508L16.5804 12.5804L17.4508 10.3739C17.5397 10.1482 17.7576 10 18 10C18.2424 10 18.4603 10.1482 18.5492 10.3739Z" fill="currentColor" stroke="none"/>
      <path d="M5.8433 9.2337L6.3873 10.6127L7.7663 11.1567C7.9074 11.2123 8 11.3485 8 11.5C8 11.6515 7.9074 11.7877 7.7663 11.8433L6.3873 12.3873L5.8433 13.7663C5.7877 13.9074 5.6515 14 5.5 14C5.3485 14 5.2123 13.9074 5.1567 13.7663L4.6127 12.3873L3.2337 11.8433C3.0926 11.7877 3 11.6515 3 11.5C3 11.3485 3.0926 11.2123 3.2337 11.1567L4.6127 10.6127L5.1567 9.2337C5.2123 9.0926 5.3485 9 5.5 9C5.6515 9 5.7877 9.0926 5.8433 9.2337Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
    </svg>
  )
}
