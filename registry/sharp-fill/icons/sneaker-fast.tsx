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
      <path d="M14.469 10.45C14.526 10.51 14.588 10.56 14.653 10.6L14.972 10.82L14.395 11.44L15.863 12.8L16.659 11.94L18.408 13.1L15.91 15.79L17.377 17.15L19.291 15.09L20.092 14.23C21.917 15.51 22.999 17.65 22.999 19.94C22.999 21.02 22.161 22 20.999 22H7.819L7.821 21C7.82 18.94 6.894 17.49 5.738 16.57C4.617 15.67 3.293 15.27 2.386 15.16L1.379 15.04L1.784 11.15C1.835 10.91 1.985 10.64 2.185 10.5C2.414 10.33 2.704 10.27 2.981 10.33L7.659 11.32L10.801 9.47L8.832 7.37L10.289 6L14.469 10.45ZM11.861 14.18L13.33 15.54L15.86 12.8L14.39 11.44L11.861 14.18ZM2.151 17.14C2.761 17.22 3.714 17.51 4.49 18.13C5.231 18.73 5.82 19.62 5.821 21L5.819 21.96L1.955 21.78C1.688 21.77 1.437 21.65 1.258 21.46C1.078 21.26 0.986 20.99 1.002 20.73L1.215 17.03L2.151 17.14Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M1 3L9 3M1 7L6 7"/>
    </svg>
  )
}
