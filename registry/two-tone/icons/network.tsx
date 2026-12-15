import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Network({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M16 2L8 2C7.1775 2 6.4204 2.3369 5.8787 2.8787C5.3369 3.4204 5 4.1775 5 5L5 10C5 10.8225 5.3369 11.5796 5.8787 12.1213C6.4204 12.6631 7.1775 13 8 13L16 13C16.8225 13 17.5796 12.6631 18.1213 12.1213C18.6631 11.5796 19 10.8225 19 10L19 5C19 4.1775 18.6631 3.4204 18.1213 2.8787C17.5796 2.3369 16.8225 2 16 2ZM14.8284 20.8284C15.5512 20.1057 16 19.0986 16 18C16 16.9014 15.5512 15.8943 14.8284 15.1716C14.1057 14.4488 13.0986 14 12 14C10.9014 14 9.8943 14.4488 9.1716 15.1716C8.4488 15.8943 8 16.9014 8 18C8 19.0986 8.4488 20.1057 9.1716 20.8284C9.8943 21.5512 10.9014 22 12 22C13.0986 22 14.1057 21.5512 14.8284 20.8284Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M8 3L16 3C17.1046 3 18 3.8954 18 5L18 10C18 11.1046 17.1046 12 16 12L8 12C6.8954 12 6 11.1046 6 10L6 5C6 3.8954 6.8954 3 8 3ZM15 18C15 19.6569 13.6569 21 12 21C10.3431 21 9 19.6569 9 18C9 16.3431 10.3431 15 12 15C13.6569 15 15 16.3431 15 18ZM12 12L12 15M2 18L9 18M15 18L22 18"/>
    </svg>
  )
}
