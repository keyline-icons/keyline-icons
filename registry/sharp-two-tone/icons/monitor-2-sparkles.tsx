import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Monitor2Sparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M12 17L12 21M7 21L14 21" strokeOpacity="0.4"/>
      <path d="M12 18L12 17L2 17L2 3L22 3L22 12"/>
      <path d="M19.5492 14.3739L20.4196 16.5804L22.6261 17.4508C22.8518 17.5397 23 17.7576 23 18C23 18.2424 22.8518 18.4603 22.6261 18.5492L20.4196 19.4196L19.5492 21.6261C19.4603 21.8518 19.2424 22 19 22C18.7576 22 18.5397 21.8518 18.4508 21.6261L17.5804 19.4196L15.3739 18.5492C15.1482 18.4603 15 18.2424 15 18C15 17.7576 15.1482 17.5397 15.3739 17.4508L17.5804 16.5804L18.4508 14.3739C18.5397 14.1482 18.7576 14 19 14C19.2424 14 19.4603 14.1482 19.5492 14.3739Z" fill="currentColor" stroke="none"/>
      <path d="M14.8433 9.2337L15.3873 10.6127L16.7663 11.1567C16.9074 11.2123 17 11.3485 17 11.5C17 11.6515 16.9074 11.7877 16.7663 11.8433L15.3873 12.3873L14.8433 13.7663C14.7877 13.9074 14.6515 14 14.5 14C14.3485 14 14.2123 13.9074 14.1567 13.7663L13.6127 12.3873L12.2337 11.8433C12.0926 11.7877 12 11.6515 12 11.5C12 11.3485 12.0926 11.2123 12.2337 11.1567L13.6127 10.6127L14.1567 9.2337C14.2123 9.0926 14.3485 9 14.5 9C14.6515 9 14.7877 9.0926 14.8433 9.2337Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
    </svg>
  )
}
