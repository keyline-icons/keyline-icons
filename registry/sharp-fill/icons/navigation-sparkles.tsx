import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function NavigationSparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M6.0584 21.2211L12.5195 8.297C12.7175 7.901 13.2825 7.901 13.4805 8.297L19.9416 21.2211C20.1557 21.6493 19.7453 22.1225 19.2912 21.9712L13.1699 19.9304C13.0596 19.8937 12.9404 19.8937 12.8301 19.9304L6.7088 21.9712C6.2547 22.1225 5.8443 21.6493 6.0584 21.2211Z" fill="currentColor" stroke="none"/>
      <path d="M6 22L13 8L20 22L13 19.8739Z"/>
      <path d="M7.5492 1.3739L8.4196 3.5804L10.6261 4.4508C10.8518 4.5397 11 4.7576 11 5C11 5.2424 10.8518 5.4603 10.6261 5.5492L8.4196 6.4196L7.5492 8.6261C7.4603 8.8518 7.2424 9 7 9C6.7576 9 6.5397 8.8518 6.4508 8.6261L5.5804 6.4196L3.3739 5.5492C3.1482 5.4603 3 5.2424 3 5C3 4.7576 3.1482 4.5397 3.3739 4.4508L5.5804 3.5804L6.4508 1.3739C6.5397 1.1482 6.7576 1 7 1C7.2424 1 7.4603 1.1482 7.5492 1.3739ZM16.8433 1.2337L17.3873 2.6127L18.7663 3.1567C18.9074 3.2123 19 3.3485 19 3.5C19 3.6515 18.9074 3.7877 18.7663 3.8433L17.3873 4.3873L16.8433 5.7663C16.7877 5.9074 16.6515 6 16.5 6C16.3485 6 16.2123 5.9074 16.1567 5.7663L15.6127 4.3873L14.2337 3.8433C14.0926 3.7877 14 3.6515 14 3.5C14 3.3485 14.0926 3.2123 14.2337 3.1567L15.6127 2.6127L16.1567 1.2337C16.2123 1.0926 16.3485 1 16.5 1C16.6515 1 16.7877 1.0926 16.8433 1.2337Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
