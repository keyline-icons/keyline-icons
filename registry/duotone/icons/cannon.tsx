import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Cannon({ size = 24, ...props }: IconProps) {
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
      <path d="M4.343 14.4526C4.4556 14.5058 4.5715 14.5495 4.6897 14.5836C4.6474 14.883 4.6256 15.1889 4.6256 15.5C4.6256 19.09 7.5357 22 11.1256 22C14.7156 22 17.6256 19.09 17.6256 15.5C17.6256 13.6987 16.8929 12.0685 15.7093 10.8913L18.919 9.6721L21.1208 9.5388C21.7414 9.5012 22.3109 9.1756 22.6584 8.6603C23.0057 8.1451 23.0939 7.4951 22.896 6.9058L21.7065 3.3635C21.5128 2.7862 21.0648 2.3274 20.4923 2.1198C19.9201 1.9123 19.2821 1.9772 18.7633 2.2961L16.8723 3.4583L4.8948 6.47C3.9493 6.7077 3.1448 7.3301 2.6772 8.1856C2.2096 9.0411 2.1201 10.0542 2.4303 10.9784L3.1436 13.1027C3.3431 13.6967 3.7767 14.1846 4.343 14.4526Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M17.6256 15.5C17.6256 19.09 14.7156 22 11.1256 22C7.5357 22 4.6256 19.09 4.6256 15.5C4.6256 11.9101 7.5357 9 11.1256 9C14.7156 9 17.6256 11.9101 17.6256 15.5ZM13.6256 15.5C13.6256 14.1193 12.5064 13 11.1256 13C9.7449 13 8.6256 14.1193 8.6256 15.5C8.6256 16.8808 9.7449 18 11.1256 18C12.5064 18 13.6256 16.8808 13.6256 15.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M6.3914 18.2996L2 20.8964"/>
    </svg>
  )
}
