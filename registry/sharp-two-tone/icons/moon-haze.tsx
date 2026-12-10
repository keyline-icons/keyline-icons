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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12 2C12.3843 2 12.7358 2.2201 12.9023 2.5664C13.0689 2.9128 13.0213 3.3248 12.7813 3.625C11.5145 5.2091 11.6405 7.4911 13.0742 8.9258L13.2109 9.0566C14.6506 10.3663 16.8404 10.4459 18.375 9.2188C18.6752 8.9787 19.0872 8.9311 19.4336 9.0977C19.7799 9.2642 20 9.6157 20 10C20 11.2257 19.7248 12.3895 19.2305 13.4297C19.0648 13.7781 18.712 13.9999 18.3262 14L5.6738 14C5.288 13.9999 4.9352 13.7781 4.7695 13.4297C4.2752 12.3895 4 11.2257 4 10C4 5.5817 7.5817 2 12 2Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 17H21M4 21H11M13 21H20" strokeOpacity="0.4"/>
      <path d="M18.055 13.571L18.326 13C18.758 12.091 19 11.074 19 10C17.018 11.585 14.162 11.427 12.367 9.633C10.573 7.838 10.415 4.982 12 3C8.134 3 5 6.134 5 10C5 11.074 5.242 12.091 5.674 13L5.945 13.571"/>
    </svg>
  )
}
