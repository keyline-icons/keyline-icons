import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function TentCircus({ size = 24, ...props }: IconProps) {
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
      <path d="M12 7.4L12 2.5C12 2.34 12.0766 2.1897 12.206 2.0956C12.3354 2.0015 12.502 1.975 12.6542 2.0244L19.1359 4.1254C19.342 4.1922 19.4816 4.3841 19.4817 4.6007C19.4819 4.8173 19.3425 5.0094 19.1365 5.0765L12 7.4M12 6.4C13.2945 10.384 17.8156 11.5449 21.6966 13.2044C21.8207 13.2574 21.918 13.3584 21.9666 13.4843C22.0151 13.6102 22.0107 13.7504 21.9543 13.873C21.0845 15.7647 19.1853 17 17.0726 17C15.1878 17 13.4489 16.0575 12.4144 14.5248C12.3214 14.3871 12.1661 14.3045 12 14.3045C11.8338 14.3045 11.6785 14.3871 11.5856 14.5248C10.5511 16.0575 8.8122 17 6.9274 17C4.8147 17 2.9155 15.7647 2.0457 13.873C1.9893 13.7504 1.9849 13.6102 2.0334 13.4843C2.082 13.3584 2.1793 13.2575 2.3034 13.2044C6.1844 11.5449 10.7055 10.384 12 6.4ZM4 16.1327L4 21C4 21.5523 4.4477 22 5 22L19 22C19.5523 22 20 21.5523 20 21L20 16.1327M9.6 16.3239C9.4334 18.2287 9.1663 20.1234 8.8 22M14.4 16.3239C14.5666 18.2287 14.8337 20.1234 15.2 22"/>
    </svg>
  )
}
