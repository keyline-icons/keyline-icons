import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HouseLock({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M11.3857 2.2071C11.7469 1.926 12.253 1.926 12.6142 2.2071L23 10.2891L21.7714 11.8673L21 11.2667L21 21.0001C20.9998 21.5522 20.5521 22.0001 20 22.0001L4 22.0001C3.4478 22.0001 3.0001 21.5522 3 21.0001L3 11.2667L2.2285 11.8673L1 10.2891L11.3857 2.2071ZM9 12L8.5 12C7.9477 12 7.5 12.4477 7.5 13L7.5 17C7.5 17.5523 7.9477 18 8.5 18L15.5 18C16.0523 18 16.5 17.5523 16.5 17L16.5 13C16.5 12.4477 16.0523 12 15.5 12L15 12L15 11C15 10.1775 14.6631 9.4204 14.1213 8.8787C13.5796 8.3369 12.8225 8 12 8C11.1775 8 10.4204 8.3369 9.8787 8.8787C9.3369 9.4204 9 10.1775 9 11ZM13 12L13 11C13 10.7179 12.8892 10.475 12.7071 10.2929C12.525 10.1108 12.2821 10 12 10C11.7179 10 11.475 10.1108 11.2929 10.2929C11.1108 10.475 11 10.7179 11 11L11 12Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
