import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SyringeOff({ size = 24, ...props }: IconProps) {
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
      <path d="M14.8284 14.8284L10.8076 18.8492C10.245 19.4119 9.4819 19.7279 8.6863 19.7279C7.8906 19.7279 7.1276 19.4119 6.565 18.8492L3.7071 21.7071C3.3166 22.0976 2.6834 22.0976 2.2929 21.7071C1.9024 21.3166 1.9024 20.6834 2.2929 20.2929L5.1508 17.435C4.5881 16.8724 4.2721 16.1094 4.2721 15.3137C4.2721 14.5181 4.5881 13.755 5.1508 13.1924L9.1716 9.1716ZM13.2218 3.7071L16.0502 6.5355L17.4645 5.1213L16.0503 3.7071C15.6598 3.3166 15.6598 2.6834 16.0503 2.2929C16.4408 1.9024 17.074 1.9024 17.4645 2.2929L21.7071 6.5355C22.0976 6.926 22.0976 7.5592 21.7071 7.9497C21.3166 8.3402 20.6834 8.3402 20.2929 7.9497L18.8787 6.5355L17.4645 7.9498L20.2929 10.7782C20.6834 11.1687 20.6834 11.8019 20.2929 12.1924C19.9024 12.5829 19.2692 12.5829 18.8787 12.1924L18.1716 11.4853L17.6569 12C17.2663 12.3905 16.6332 12.3905 16.2427 12L12 7.7573C11.6095 7.3668 11.6095 6.7337 12 6.3431L12.5147 5.8284L11.8076 5.1213C11.4171 4.7308 11.4171 4.0976 11.8076 3.7071C12.1981 3.3166 12.8313 3.3166 13.2218 3.7071Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 2L22 22"/>
    </svg>
  )
}
