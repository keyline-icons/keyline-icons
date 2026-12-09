import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Moonrise({ size = 24, ...props }: IconProps) {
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
      <path d="M12.9497 16.9497C11.6841 18.2154 9.9327 19 8 19C4.134 19 1 15.866 1 12C1 8.134 4.134 5 8 5C8.5523 5 9 5.4477 9 6C9 6.2271 8.9227 6.4474 8.7809 6.6247C7.7404 7.9253 7.8442 9.8003 9.022 10.978C10.1997 12.1558 12.0747 12.2596 13.3753 11.2191C13.5526 11.0773 13.7729 11 14 11C14.5523 11 15 11.4477 15 12C15 13.9327 14.2154 15.6841 12.9497 16.9497Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M1 22L23 22" strokeOpacity="0.4"/>
      <path d="M18 10L18 2M14.2071 5.7929L18 2L21.7929 5.7929"/>
    </svg>
  )
}
