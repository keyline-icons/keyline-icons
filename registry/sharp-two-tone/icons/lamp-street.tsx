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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M21.7682 10.3598L16.7682 4.3598C16.5782 4.1318 16.2968 4 16 4C15.7032 4 15.4218 4.1318 15.2318 4.3598L10.2318 10.3598C9.9834 10.6579 9.9298 11.0728 10.0944 11.4242C10.2264 11.706 10.4797 11.9063 10.7751 11.9744L12.0194 18.1961C12.1129 18.6635 12.5233 19 13 19L19 19C19.4767 19 19.8871 18.6635 19.9806 18.1961L21.2249 11.9744C21.5203 11.9063 21.7736 11.706 21.9056 11.4242C22.0702 11.0728 22.0166 10.6579 21.7682 10.3598Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M5 22L5 7.4C5 4.4177 7.4177 2 10.4 2C13.1075 2 16 2.6668 16 5M1 22L9 22M16 5L21 11L11 11ZM9 11L23 11M11.6 11L13 18L19 18L20.4 11M16 18L16 21.4"/>
    </svg>
  )
}
