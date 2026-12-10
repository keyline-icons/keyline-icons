import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Resolution2k({ size = 24, ...props }: IconProps) {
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
      <path d="M22 3C22.5523 3 23 3.4477 23 4L23 20C23 20.5523 22.5523 21 22 21L2 21C1.4477 21 1 20.5523 1 20L1 4C1 3.4477 1.4477 3 2 3L22 3ZM7.999 7.25C7.2871 7.2501 6.6091 7.4628 6.0664 7.8994C5.5209 8.3384 5.1551 8.9697 5.0127 9.7285L4.9941 9.8232L6.4688 10.1006L6.4863 10.0049C6.569 9.5644 6.7653 9.2628 7.0068 9.0684C7.2515 8.8716 7.5862 8.7501 7.999 8.75C8.7804 8.75 9.499 9.4379 9.499 10.4004C9.4989 11.135 9.1518 11.6067 8.376 12.3955L5.2266 15.4629C5.0079 15.6758 4.9398 15.9995 5.0547 16.2822C5.1695 16.5648 5.444 16.7499 5.749 16.75L10.999 16.75L10.999 15.25L7.5947 15.25L9.4229 13.4707C9.4266 13.4671 9.4299 13.4627 9.4336 13.459C10.2258 12.6547 10.9989 11.7958 10.999 10.4004C10.999 8.6969 9.6936 7.25 7.999 7.25ZM12.999 7.25L12.999 16.75L14.499 16.75L14.499 13.249L15.3271 12.3359L17.6973 16.5479L18.3506 16.1797L19.0039 15.8125L16.3896 11.165L19.0039 8.2842L17.8936 7.2764L14.499 11.0176L14.499 7.25L12.999 7.25Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
