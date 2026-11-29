import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Student({ size = 24, ...props }: IconProps) {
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
      <path d="M3 4.5C3 4.0626 3.2842 3.676 3.7017 3.5455L7.7017 2.2955L11.7017 1.0455C11.7983 1.0153 11.8988 1 12 1C12.1012 1 12.2017 1.0153 12.2983 1.0455L20.2983 3.5455C20.7158 3.676 21 4.0626 21 4.5C21 4.9374 20.7158 5.324 20.2983 5.4545L15.8323 6.8501C15.9414 7.2143 16 7.6003 16 8C16 10.2091 14.2091 12 12 12C9.7909 12 8 10.2091 8 8C8 7.6003 8.0586 7.2143 8.1677 6.8501L5 5.8602L5 11.5L3 11.5ZM12 23L5 23C4.4477 23 4 22.5523 4 22L4 21C4 17.134 7.134 14 11 14L13 14C16.866 14 20 17.134 20 21L20 22C20 22.5523 19.5523 23 19 23Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M13.9225 7.4469L12.2983 7.9545C12.2017 7.9847 12.1012 8 12 8C11.8988 8 11.7983 7.9847 11.7017 7.9545L10.0775 7.4469C10.027 7.6226 10 7.8081 10 8C10 9.1046 10.8954 10 12 10C13.1046 10 14 9.1046 14 8C14 7.8081 13.973 7.6226 13.9225 7.4469Z" fill="currentColor"/>
    </svg>
  )
}
