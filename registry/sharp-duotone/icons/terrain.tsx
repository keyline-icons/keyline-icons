import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Terrain({ size = 24, ...props }: IconProps) {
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
      <path d="M17.4386 19.4587L12.4386 21.8987C12.302 21.9654 12.152 22 12 22C11.848 22 11.698 21.9654 11.5614 21.8987L1.5614 17.0187C1.2179 16.8511 1 16.5022 1 16.12L1 11.2C1 10.9745 1.0762 10.7556 1.2163 10.5788L7.7163 2.3788C7.906 2.1395 8.1946 2 8.5 2C8.8081 2 9.099 2.142 9.2885 2.385L12.4407 6.4262L14.2443 4.3451C14.4343 4.1259 14.71 4 15 4C15.2443 4 15.4802 4.0894 15.663 4.2514L22.663 10.4514C22.8773 10.6412 23 10.9137 23 11.2L23 16.12C23 16.5022 22.7821 16.8511 22.4386 17.0187Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M1 11.818L1 11.2C1 10.9745 1.0762 10.7556 1.2163 10.5788L7.7163 2.3788C7.906 2.1395 8.1946 2 8.5 2C8.8081 2 9.099 2.142 9.2885 2.385L12.4407 6.4262L14.2443 4.3451C14.4343 4.1259 14.71 4 15 4C15.2443 4 15.4802 4.0894 15.663 4.2514L22.663 10.4514C22.8773 10.6412 23 10.9137 23 11.2L23 11.818L12.4472 17.0944C12.3084 17.1639 12.1552 17.2 12 17.2C11.8448 17.2 11.6916 17.1639 11.5528 17.0944Z" fill="currentColor"/>
    </svg>
  )
}
