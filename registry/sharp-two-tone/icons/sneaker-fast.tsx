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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M22.999 19.94C22.999 21.02 22.161 22 20.999 22H6.821C6.806 22 6.791 22 6.776 22L1.955 21.78C1.688 21.77 1.437 21.65 1.258 21.46C1.078 21.26 0.986 20.99 1.002 20.73L1.269 16.1C1.27 16.08 1.272 16.07 1.273 16.05L1.784 11.15C1.836 10.91 1.985 10.64 2.185 10.5C2.415 10.33 2.704 10.27 2.981 10.33L7.659 11.32L10.801 9.47L8.832 7.37L10.289 6L14.469 10.45C14.526 10.51 14.588 10.56 14.653 10.6L19.967 14.14C21.869 15.41 22.999 17.6 22.999 19.94Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M1 3L9 3M1 7L6 7M9.56 6.68L12.386 9.69M18.562 14.4L15.125 12.12L14.099 11.44C13.969 11.35 13.849 11.25 13.741 11.13L12.386 9.69M18.562 14.4L19.414 14.97C21.022 16.04 21.999 17.92 21.999 19.93C21.999 20.52 21.551 21 20.999 21H6.821L2 20.78L2.268 16.15L2.774 11.31L7.833 12.38L12.386 9.69M15.125 12.12L12.595 14.86M2.268 16.15C3.785 16.33 6.821 17.55 6.821 21M18.562 14.4L16.643 16.47"/>
    </svg>
  )
}
