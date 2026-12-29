import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FunctionSparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M5.6319 19.692L6 20.076C6.5658 20.6663 7.348 21 8.1657 21C9.5051 21 10.6823 20.1121 11.0502 18.8242L14.9498 5.1758C15.3177 3.8879 16.4949 3 17.8343 3C18.652 3 19.4342 3.3337 20 3.924L20.2781 4.2141M10 10L18.5 10"/>
      <path d="M7.5492 2.3739L8.4196 4.5804L10.6261 5.4508C10.8518 5.5397 11 5.7576 11 6C11 6.2424 10.8518 6.4603 10.6261 6.5492L8.4196 7.4196L7.5492 9.6261C7.4603 9.8518 7.2424 10 7 10C6.7576 10 6.5397 9.8518 6.4508 9.6261L5.5804 7.4196L3.3739 6.5492C3.1482 6.4603 3 6.2424 3 6C3 5.7576 3.1482 5.5397 3.3739 5.4508L5.5804 4.5804L6.4508 2.3739C6.5397 2.1482 6.7576 2 7 2C7.2424 2 7.4603 2.1482 7.5492 2.3739Z" fill="currentColor" stroke="none"/>
      <path d="M5.8433 12.2337L6.3873 13.6127L7.7663 14.1567C7.9074 14.2123 8 14.3485 8 14.5C8 14.6515 7.9074 14.7877 7.7663 14.8433L6.3873 15.3873L5.8433 16.7663C5.7877 16.9074 5.6515 17 5.5 17C5.3485 17 5.2123 16.9074 5.1567 16.7663L4.6127 15.3873L3.2337 14.8433C3.0926 14.7877 3 14.6515 3 14.5C3 14.3485 3.0926 14.2123 3.2337 14.1567L4.6127 13.6127L5.1567 12.2337C5.2123 12.0926 5.3485 12 5.5 12C5.6515 12 5.7877 12.0926 5.8433 12.2337Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
    </svg>
  )
}
