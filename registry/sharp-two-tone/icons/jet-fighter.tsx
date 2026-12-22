import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function JetFighter({ size = 24, ...props }: IconProps) {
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
      <path d="M15.501 6.9662L12.901 1.5662C12.7343 1.2201 12.3842 1 12 1C11.6158 1 11.2657 1.2201 11.099 1.5662L8.499 6.9662C8.4338 7.1015 8.4 7.2498 8.4 7.4L8.4 8.8688L1.4401 13.5714C1.1649 13.7574 1 14.0678 1 14.4L1 16C1 16.5523 1.4477 17 2 17L8.4 17L8.4 18.0281L5.493 19.7381C5.1875 19.9177 5 20.2456 5 20.6L5 22C5 22.5523 5.4477 23 6 23L18 23C18.5523 23 19 22.5523 19 22L19 20.6C19 20.2456 18.8125 19.9177 18.507 19.7381L15.6 18.0281L15.6 17L22 17C22.5523 17 23 16.5523 23 16L23 14.4C23 14.0678 22.8351 13.7574 22.5599 13.5714L15.6 8.8688L15.6 7.4C15.6 7.2498 15.5662 7.1015 15.501 6.9662Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M12 2L14.6 7.4L14.6 9.4L22 14.4L22 16L14.6 16L14.6 18.6L18 20.6L18 22L6 22L6 20.6L9.4 18.6L9.4 16L2 16L2 14.4L9.4 9.4L9.4 7.4ZM22 10L22 19M2 10L2 19"/>
    </svg>
  )
}
