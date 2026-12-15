import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function OrbWave({ size = 24, ...props }: IconProps) {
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
      <path d="M23 12C23 18.0751 18.0751 23 12 23C5.9249 23 1 18.0751 1 12C1 5.9249 5.9249 1 12 1C18.0751 1 23 5.9249 23 12Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M1.6634 15.7622C0.7024 13.1219 2.6482 10 6.2729 10C8.3997 10 10.3246 11.0676 12 12C13.6754 12.9324 15.6003 14 17.7271 14C21.3518 14 23.2976 10.8781 22.3366 8.2378C22.7755 9.4436 23 10.7168 23 12C23 18.0751 18.0751 23 12 23C7.3756 23 3.245 20.1077 1.6634 15.7622Z" fill="currentColor"/>
    </svg>
  )
}
