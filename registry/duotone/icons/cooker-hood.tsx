import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CookerHood({ size = 24, ...props }: IconProps) {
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
      <path d="M3.5193 14L7 9.6492L7 5C7 3.8954 7.8954 3 9 3L15 3C16.1046 3 17 3.8954 17 5L17.0001 9.6493L20.4807 14L20.5 14C21.8807 14 23 15.1193 23 16.5L23 18.5C23 19.8807 21.8807 21 20.5 21L3.5 21C2.1193 21 1 19.8807 1 18.5L1 16.5C1 15.1193 2.1193 14 3.5 14Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M3.5 16L20.5 16C20.7761 16 21 16.2239 21 16.5L21 18.5C21 18.7761 20.7761 19 20.5 19L3.5 19C3.2239 19 3 18.7761 3 18.5L3 16.5C3 16.2239 3.2239 16 3.5 16Z" fill="currentColor"/>
    </svg>
  )
}
