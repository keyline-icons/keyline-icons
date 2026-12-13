import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CursorRecord({ size = 24, ...props }: IconProps) {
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
      <path d="M1.2989 1.2867C1.5721 1.018 1.9749 0.9294 2.336 1.0582L15.3623 5.7037C15.7418 5.8391 16.0025 6.1892 16.0245 6.5914C16.0462 6.9936 15.8245 7.3699 15.462 7.5455L10.2452 10.0729L7.3067 15.5192C7.1177 15.869 6.7391 16.0739 6.3428 16.0406C5.9466 16.0073 5.6075 15.7423 5.4795 15.3658L1.0528 2.3209C0.9297 1.9579 1.0258 1.5558 1.2989 1.2867Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M18 14C20.2091 14 22 15.7909 22 18C22 20.2091 20.2091 22 18 22C15.7909 22 14 20.2091 14 18C14 15.7909 15.7909 14 18 14Z"/>
      <path d="M18 17C18.5523 17 19 17.4477 19 18C19 18.5523 18.5523 19 18 19C17.4477 19 17 18.5523 17 18C17 17.4477 17.4477 17 18 17Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
