import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function DatabaseNetwork({ size = 24, ...props }: IconProps) {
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
      <path d="M19 9.5L19 15C19 15.3501 18.8915 15.6637 18.7303 15.9262C18.573 16.1826 18.3648 16.3926 18.1475 16.5639C17.7186 16.9019 17.16 17.1625 16.5589 17.3629C15.3462 17.7671 13.7345 18 12 18C10.2655 18 8.6538 17.7671 7.4411 17.3629C6.84 17.1625 6.2814 16.9019 5.8525 16.5639C5.6352 16.3926 5.427 16.1826 5.2697 15.9262C5.1085 15.6637 5 15.3501 5 15L5 4C5 3.6499 5.1085 3.3363 5.2697 3.0738C5.427 2.8174 5.6352 2.6074 5.8525 2.4361C6.2814 2.0981 6.84 1.8375 7.4411 1.6371C8.6538 1.2329 10.2655 1 12 1C13.7345 1 15.3462 1.2329 16.5589 1.6371C17.16 1.8375 17.7186 2.0981 18.1475 2.4361C18.3648 2.6074 18.573 2.8174 18.7303 3.0738C18.8915 3.3363 19 3.6499 19 4Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M18 4C18 5.1046 15.3138 6 12 6C8.6862 6 6 5.1046 6 4C6 2.8954 8.6862 2 12 2C15.3138 2 18 2.8954 18 4ZM6 4V15C6 16.1046 8.6862 17 12 17C15.3138 17 18 16.1046 18 15V4M6 9.5C6 10.6046 8.6862 11.5 12 11.5C15.3138 11.5 18 10.6046 18 9.5M12 17L12 21.5M2 21.5L22 21.5"/>
      <path d="M12 20C12.8284 20 13.5 20.6716 13.5 21.5C13.5 22.3284 12.8284 23 12 23C11.1716 23 10.5 22.3284 10.5 21.5C10.5 20.6716 11.1716 20 12 20Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
