import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SendOff({ size = 24, ...props }: IconProps) {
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
      <path d="M18.2384 18.2384L17.2535 21.5673C17.0021 22.4169 16.2217 22.9999 15.3357 22.9999C14.6748 22.9999 14.0565 22.6734 13.6839 22.1275L9.1044 15.4197C8.9639 15.2139 8.7861 15.0361 8.5803 14.8956L1.8725 10.3161C1.3266 9.9435 1.0001 9.3252 1.0001 8.6643C1.0001 7.7783 1.5831 6.9979 2.4327 6.7465L5.7616 5.7616L18.2384 18.2384ZM11.4326 11.4326L7.6311 14.2476L8.5803 14.8956C8.7861 15.0361 8.9639 15.2139 9.1044 15.4197L9.7524 16.3689L12.5674 12.5674L11.4326 11.4326ZM21.7163 1.0411C21.8084 1.0138 21.9039 1 22 1C22.5523 1 23 1.4477 23 2C23 2.0961 22.9862 2.1916 22.9589 2.2837L19.6841 13.3521C19.5841 13.6902 19.3133 13.9507 18.9715 14.0376C18.6297 14.1244 18.2675 14.0248 18.0181 13.7755L10.2245 5.9819C9.9752 5.7325 9.8756 5.3703 9.9624 5.0285C10.0493 4.6867 10.3098 4.4159 10.6479 4.3159L21.7163 1.0411ZM14.3725 10.1298L15.8057 8.1943L13.8702 9.6275L14.3725 10.1298Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M2 2L22 22"/>
    </svg>
  )
}
