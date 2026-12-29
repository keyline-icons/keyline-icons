import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CropSparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M6 1L6 13M11 18L23 18M18 23L18 6L1 6"/>
      <path d="M5.5492 15.3739L6.4196 17.5804L8.6261 18.4508C8.8518 18.5397 9 18.7576 9 19C9 19.2424 8.8518 19.4603 8.6261 19.5492L6.4196 20.4196L5.5492 22.6261C5.4603 22.8518 5.2424 23 5 23C4.7576 23 4.5397 22.8518 4.4508 22.6261L3.5804 20.4196L1.3739 19.5492C1.1482 19.4603 1 19.2424 1 19C1 18.7576 1.1482 18.5397 1.3739 18.4508L3.5804 17.5804L4.4508 15.3739C4.5397 15.1482 4.7576 15 5 15C5.2424 15 5.4603 15.1482 5.5492 15.3739Z" fill="currentColor" stroke="none"/>
      <path d="M11.8433 10.2337L12.3873 11.6127L13.7663 12.1567C13.9074 12.2123 14 12.3485 14 12.5C14 12.6515 13.9074 12.7877 13.7663 12.8433L12.3873 13.3873L11.8433 14.7663C11.7877 14.9074 11.6515 15 11.5 15C11.3485 15 11.2123 14.9074 11.1567 14.7663L10.6127 13.3873L9.2337 12.8433C9.0926 12.7877 9 12.6515 9 12.5C9 12.3485 9.0926 12.2123 9.2337 12.1567L10.6127 11.6127L11.1567 10.2337C11.2123 10.0926 11.3485 10 11.5 10C11.6515 10 11.7877 10.0926 11.8433 10.2337Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
    </svg>
  )
}
