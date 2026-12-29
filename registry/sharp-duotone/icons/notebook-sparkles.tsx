import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function NotebookSparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M11 2L22 2L22 22L6 22L6 11M3 12L9 12M3 17L9 17M18 5L18 19"/>
      <path d="M5.5492 1.3739L6.4196 3.5804L8.6261 4.4508C8.8518 4.5397 9 4.7576 9 5C9 5.2424 8.8518 5.4603 8.6261 5.5492L6.4196 6.4196L5.5492 8.6261C5.4603 8.8518 5.2424 9 5 9C4.7576 9 4.5397 8.8518 4.4508 8.6261L3.5804 6.4196L1.3739 5.5492C1.1482 5.4603 1 5.2424 1 5C1 4.7576 1.1482 4.5397 1.3739 4.4508L3.5804 3.5804L4.4508 1.3739C4.5397 1.1482 4.7576 1 5 1C5.2424 1 5.4603 1.1482 5.5492 1.3739Z" fill="currentColor" stroke="none"/>
      <path d="M11.8433 6.2337L12.3873 7.6127L13.7663 8.1567C13.9074 8.2123 14 8.3485 14 8.5C14 8.6515 13.9074 8.7877 13.7663 8.8433L12.3873 9.3873L11.8433 10.7663C11.7877 10.9074 11.6515 11 11.5 11C11.3485 11 11.2123 10.9074 11.1567 10.7663L10.6127 9.3873L9.2337 8.8433C9.0926 8.7877 9 8.6515 9 8.5C9 8.3485 9.0926 8.2123 9.2337 8.1567L10.6127 7.6127L11.1567 6.2337C11.2123 6.0926 11.3485 6 11.5 6C11.6515 6 11.7877 6.0926 11.8433 6.2337Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
    </svg>
  )
}
