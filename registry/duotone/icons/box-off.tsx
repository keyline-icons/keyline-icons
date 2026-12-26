import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxOff({ size = 24, ...props }: IconProps) {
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
      <path d="M19.5315 19.5315L13.3613 22.6734C12.9396 22.8881 12.4732 23 12 23C11.5268 23 11.0604 22.8881 10.6387 22.6734L2.6387 18.5997C1.6332 18.0877 1 17.0547 1 15.9263L1 8.0737C1 6.9453 1.6332 5.9123 2.6387 5.4003L4.4685 4.4685ZM8.2532 4.0106C8.0657 3.8231 7.9603 3.5687 7.9603 3.3035C7.9603 2.9273 8.1714 2.583 8.5066 2.4124L10.6387 1.3267C11.0604 1.112 11.5268 1.0001 12 1.0001C12.4732 1.0001 12.9396 1.112 13.3613 1.3267L20.2576 4.8383C20.5927 5.0089 20.8038 5.3533 20.8038 5.7294C20.8038 6.1038 20.5946 6.4469 20.2618 6.6183L14.7065 9.4806C14.5649 9.5536 14.4078 9.5916 14.2485 9.5916C13.9833 9.5916 13.7289 9.4863 13.5414 9.2988ZM21.542 8.2086C21.6836 8.1356 21.8407 8.0976 22 8.0976C22.5523 8.0976 23 8.5453 23 9.0976L23 16.3431C23 16.8954 22.5523 17.3431 22 17.3431C21.7348 17.3431 21.4804 17.2378 21.2929 17.0503L16.5111 12.2684C16.3235 12.0809 16.2182 11.8265 16.2182 11.5613C16.2182 11.1869 16.4273 10.8438 16.7601 10.6724Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 2L22 22"/>
    </svg>
  )
}
