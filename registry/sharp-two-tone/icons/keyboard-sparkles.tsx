import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function KeyboardSparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M11.5 6L22 6L22 22L2 22L2 11M7 18L17 18"/>
      <path d="M17 9L19 9L19 11L17 11ZM5 13L7 13L7 15L5 15ZM13 13L15 13L15 15L13 15ZM17 13L19 13L19 15L17 15ZM5.5492 1.3739L6.4196 3.5804L8.6261 4.4508C8.8518 4.5397 9 4.7576 9 5C9 5.2424 8.8518 5.4603 8.6261 5.5492L6.4196 6.4196L5.5492 8.6261C5.4603 8.8518 5.2424 9 5 9C4.7576 9 4.5397 8.8518 4.4508 8.6261L3.5804 6.4196L1.3739 5.5492C1.1482 5.4603 1 5.2424 1 5C1 4.7576 1.1482 4.5397 1.3739 4.4508L3.5804 3.5804L4.4508 1.3739C4.5397 1.1482 4.7576 1 5 1C5.2424 1 5.4603 1.1482 5.5492 1.3739Z" fill="currentColor" stroke="none"/>
      <path d="M9.8433 8.2337L10.3873 9.6127L11.7663 10.1567C11.9074 10.2123 12 10.3485 12 10.5C12 10.6515 11.9074 10.7877 11.7663 10.8433L10.3873 11.3873L9.8433 12.7663C9.7877 12.9074 9.6515 13 9.5 13C9.3485 13 9.2123 12.9074 9.1567 12.7663L8.6127 11.3873L7.2337 10.8433C7.0926 10.7877 7 10.6515 7 10.5C7 10.3485 7.0926 10.2123 7.2337 10.1567L8.6127 9.6127L9.1567 8.2337C9.2123 8.0926 9.3485 8 9.5 8C9.6515 8 9.7877 8.0926 9.8433 8.2337Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
    </svg>
  )
}
