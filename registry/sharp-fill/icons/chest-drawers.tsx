import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ChestDrawers({ size = 24, ...props }: IconProps) {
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
      <path d="M2.9778 2C2.5711 3.9287 2.2 5.9254 2.2 8C2.2 8.3359 2.2101 8.6692 2.2282 9L21.7718 9C21.7899 8.6692 21.8 8.3359 21.8 8C21.8 5.9254 21.4289 3.9287 21.0222 2ZM10 6C10 6.5523 9.5523 7 9 7C8.4477 7 8 6.5523 8 6C8 5.4477 8.4477 5 9 5C9.5523 5 10 5.4477 10 6ZM16 6C16 6.5523 15.5523 7 15 7C14.4477 7 14 6.5523 14 6C14 5.4477 14.4477 5 15 5C15.5523 5 16 5.4477 16 6ZM2.4232 11C2.5337 11.8338 2.6705 12.6523 2.7979 13.4575C3.0748 15.207 3.3076 16.8917 3.2021 18.536C3.1941 18.6588 3.1843 18.781 3.1721 18.9021C3.0758 19.8642 2.8408 20.7443 2.3709 21.4408L2.0736 21.8816L3.7318 23L4.029 22.5592C4.5697 21.7577 4.8703 20.8784 5.0358 20L18.9642 20C19.1297 20.8784 19.4303 21.7577 19.9709 22.5592L20.2682 23L21.9264 21.8816L21.629 21.4408C21.1592 20.7443 20.9242 19.8642 20.8276 18.9021C20.8157 18.781 20.8059 18.6588 20.7979 18.536C20.6924 16.8917 20.9252 15.207 21.2021 13.4575C21.3295 12.6523 21.4663 11.8338 21.5768 11ZM10 14C10 14.5523 9.5523 15 9 15C8.4477 15 8 14.5523 8 14C8 13.4477 8.4477 13 9 13C9.5523 13 10 13.4477 10 14ZM16 14C16 14.5523 15.5523 15 15 15C14.4477 15 14 14.5523 14 14C14 13.4477 14.4477 13 15 13C15.5523 13 16 13.4477 16 14Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M1 2L23 2"/>
    </svg>
  )
}
