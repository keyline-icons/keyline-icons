import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SneakerFast({ size = 24, ...props }: IconProps) {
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
      <path d="M23 19.94C23 21.02 22.1623 22 21 22H4.0235C2.1574 22 0.8303 20.3 1.0176 18.5L1.5362 13.54C1.7221 11.76 3.3397 10.41 5.1475 10.79L7.6612 11.32L10.8028 9.47L9.1289 7.68C8.751 7.28 8.7707 6.65 9.1729 6.27C9.5754 5.89 10.2088 5.91 10.587 6.32L14.4707 10.45C14.5273 10.51 14.5894 10.56 14.6543 10.6L19.9698 14.14L20.3164 14.39C22.0071 15.68 22.9999 17.75 23 19.94Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M1.2901 16.03L2.1836 16.14L2.2686 16.15C2.2731 16.15 2.2774 16.15 2.2774 16.15C3.0362 16.25 4.1703 16.6 5.1152 17.35C6.064 18.11 6.823 19.28 6.8233 21C6.8233 21.02 6.8213 21.04 6.8203 21.05V22H4.0234C2.1577 22 0.8304 20.3 1.0176 18.5L1.2754 16.03C1.2803 16.03 1.2852 16.03 1.2901 16.03ZM20.0956 14.22L19.2969 15.09L17.6738 16.83C17.2982 17.24 16.6644 17.26 16.2598 16.89C15.8558 16.51 15.8322 15.88 16.207 15.47L17.8291 13.73C17.8345 13.72 17.8402 13.71 17.8457 13.71L18.4082 13.1L20.0956 14.22Z" fill="currentColor" stroke="none"/>
      <path d="M16.6602 11.94L15.8623 12.8L13.6279 15.22C13.2535 15.62 12.6206 15.65 12.2149 15.27C11.8097 14.9 11.7852 14.27 12.1592 13.86L14.3916 11.44C14.4044 11.43 14.4183 11.41 14.4317 11.4L14.9727 10.82L16.6602 11.94Z" fill="currentColor" stroke="none"/>
      <path d="M2 3H8M2 7H5"/>
    </svg>
  )
}
