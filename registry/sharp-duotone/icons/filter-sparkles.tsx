import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FilterSparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M12.0528 18.4736L9 20L9 10.5001L2 2L20 2L13 10.5001L13 16"/>
      <path d="M19.5492 15.3739L20.4196 17.5804L22.6261 18.4508C22.8518 18.5397 23 18.7576 23 19C23 19.2424 22.8518 19.4603 22.6261 19.5492L20.4196 20.4196L19.5492 22.6261C19.4603 22.8518 19.2424 23 19 23C18.7576 23 18.5397 22.8518 18.4508 22.6261L17.5804 20.4196L15.3739 19.5492C15.1482 19.4603 15 19.2424 15 19C15 18.7576 15.1482 18.5397 15.3739 18.4508L17.5804 17.5804L18.4508 15.3739C18.5397 15.1482 18.7576 15 19 15C19.2424 15 19.4603 15.1482 19.5492 15.3739Z" fill="currentColor" stroke="none"/>
      <path d="M20.8433 8.2337L21.3873 9.6127L22.7663 10.1567C22.9074 10.2123 23 10.3485 23 10.5C23 10.6515 22.9074 10.7877 22.7663 10.8433L21.3873 11.3873L20.8433 12.7663C20.7877 12.9074 20.6515 13 20.5 13C20.3485 13 20.2123 12.9074 20.1567 12.7663L19.6127 11.3873L18.2337 10.8433C18.0926 10.7877 18 10.6515 18 10.5C18 10.3485 18.0926 10.2123 18.2337 10.1567L19.6127 9.6127L20.1567 8.2337C20.2123 8.0926 20.3485 8 20.5 8C20.6515 8 20.7877 8.0926 20.8433 8.2337Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
    </svg>
  )
}
