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
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M1.2989 1.2867C1.5721 1.018 1.9749 0.9294 2.336 1.0582L15.3623 5.7037C15.7418 5.8391 16.0025 6.1892 16.0245 6.5914C16.0462 6.9936 15.8245 7.3699 15.462 7.5455L10.2452 10.0729L7.3067 15.5192C7.1177 15.869 6.7391 16.0739 6.3428 16.0406C5.9466 16.0073 5.6075 15.7423 5.4795 15.3658L1.0528 2.3209C0.9297 1.9579 1.0258 1.5558 1.2989 1.2867ZM18 13C20.7614 13 23 15.2386 23 18C23 20.7614 20.7614 23 18 23C15.2386 23 13 20.7614 13 18C13 15.2386 15.2386 13 18 13ZM18 16.5C17.1716 16.5 16.5 17.1716 16.5 18C16.5 18.8284 17.1716 19.5 18 19.5C18.8284 19.5 19.5 18.8284 19.5 18C19.5 17.1716 18.8284 16.5 18 16.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
