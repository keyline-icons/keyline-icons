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
      <path d="M2 3H8M2 7H5M9.8578 7L12.3874 9.69M18.5628 14.41L15.1258 12.12L14.1007 11.44C13.9707 11.35 13.8505 11.25 13.7422 11.13L12.3874 9.69M12.3874 9.69L8.1592 12.19C7.9493 12.32 7.7048 12.36 7.4693 12.31L4.9392 11.77C3.7754 11.52 2.6621 12.39 2.531 13.64L2.2689 16.15M15.1258 12.12L12.8933 14.54M18.5628 14.41L19.4156 14.97C21.0234 16.04 22 17.92 22 19.94C22 20.52 21.5524 21 21.0002 21H6.8222M18.5628 14.41L16.9407 16.15M2.2689 16.15L2.0126 18.61C1.8794 19.88 2.8178 21 4.0239 21H6.8222M2.2689 16.15C3.7866 16.33 6.8222 17.55 6.8222 21"/>
    </svg>
  )
}
