import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function LampStreet({ size = 24, ...props }: IconProps) {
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
      <path d="M5 22L5 7.4C5 4.4177 7.4177 2 10.4 2C13.1075 2 16 2.6668 16 5M2 22L8 22M16.3841 5.4609L20.3166 10.1799C20.4408 10.3289 20.4676 10.5364 20.3853 10.7121C20.303 10.8878 20.1265 11 19.9325 11L12.0675 11C11.8735 11 11.697 10.8878 11.6147 10.7121C11.5324 10.5364 11.5592 10.3289 11.6834 10.1799L15.6159 5.4609C15.7109 5.3469 15.8516 5.281 16 5.281C16.1484 5.281 16.2891 5.3469 16.3841 5.4609ZM10 11L22 11M11.6 11L12.8392 17.1961C12.9327 17.6635 13.3431 18 13.8198 18L18.1802 18C18.6569 18 19.0673 17.6635 19.1608 17.1961L20.4 11M16 18L16 20.4"/>
    </svg>
  )
}
