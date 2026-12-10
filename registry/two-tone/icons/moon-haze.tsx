import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MoonHaze({ size = 24, ...props }: IconProps) {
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
      <path d="M12 2C12.3843 2 12.7358 2.2201 12.9023 2.5664C13.0689 2.9128 13.0213 3.3248 12.7813 3.625C11.5143 5.209 11.6402 7.491 13.0742 8.9258C14.5084 10.3595 16.7913 10.4855 18.375 9.2188C18.6752 8.9786 19.0871 8.9311 19.4336 9.0977C19.7799 9.2642 20 9.6157 20 10C20 11.2254 19.7247 12.3895 19.2305 13.4297C19.0648 13.7784 18.7122 14 18.3262 14L5.6738 14C5.2878 14 4.9352 13.7784 4.7695 13.4297C4.2753 12.3895 4 11.2254 4 10C4 5.5817 7.5817 2 12 2Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M4 17H20M5 21H10M14 21H19" strokeOpacity="0.4"/>
      <path d="M18.3264 13C18.7583 12.091 19 11.074 19 10C17.0185 11.585 14.1618 11.427 12.3673 9.633C10.5729 7.838 10.4147 4.982 12 3C8.134 3 5 6.134 5 10C5 11.074 5.2417 12.091 5.6736 13"/>
    </svg>
  )
}
