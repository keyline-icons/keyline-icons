import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function GuitarElectric({ size = 24, ...props }: IconProps) {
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
      <path d="M12.0882 11.9982C13.2903 13.2003 16.0034 13.2718 18.2031 13.3096C17.7398 14.0812 17.0215 15.1821 16.4852 15.632C15.5111 16.4494 13.9897 16.2603 13.0837 17.1663C12.053 18.197 12.4552 20.0116 11.4245 21.0423C9.5661 22.9006 6.535 21.8297 4.4556 19.7503C2.2669 17.5615 1.0233 14.4217 2.9623 12.4827C4.0499 11.395 5.9397 11.7132 7.0274 10.6255C8.2295 9.4235 9.8234 6.2875 10.7731 5.7325C10.7831 7.6325 10.7446 10.6547 12.0882 11.9982ZM12.0882 11.9982L18.1652 6.0833M17.3818 5.3209L19.1388 7.0311L22 4.5392L18.4054 2ZM6.261 15.1431L8.8572 17.6699"/>
    </svg>
  )
}
