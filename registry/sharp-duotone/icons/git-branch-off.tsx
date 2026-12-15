import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function GitBranchOff({ size = 24, ...props }: IconProps) {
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
      <path d="M14.1389 18.9693C14.6165 20.6354 16.258 22 18 22C20.0711 22 22 20.0711 22 18C22 15.9289 20.0711 14 18 14C16.2809 14 14.6597 15.329 14.1584 16.9651C13.1902 16.8828 12.3615 16.659 11.6421 16.339C10.7224 15.93 9.9768 15.3609 9.363 14.6947L7.8922 16.0501C8.6706 16.8947 9.6443 17.6394 10.8294 18.1665C11.7959 18.5963 12.8999 18.8795 14.1389 18.9693ZM2 6C2 7.7313 3.3479 9.3633 5 9.8521L5 13.3431L7 13.3431L7 12.8579L7.894 12.449C7.4801 11.5438 7.2269 10.6139 7.0973 9.8219C8.7047 9.2989 10 7.6972 10 6C10 3.9289 8.0711 2 6 2C3.9289 2 2 3.9289 2 6ZM5 18L5 22L7 22L7 18Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M22.2929 1.7071L1.7071 22.2929"/>
    </svg>
  )
}
