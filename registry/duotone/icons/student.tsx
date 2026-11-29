import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Student({ size = 24, ...props }: IconProps) {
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
      <path d="M3 4.5C3 4.2025 3.0875 3.8933 3.2771 3.6267C3.472 3.3526 3.7585 3.1479 4.1036 3.0533L11.2071 1.1067C11.7261 0.9645 12.2739 0.9645 12.7928 1.1066L16.3447 2.08L19.8964 3.0534C20.2415 3.1479 20.528 3.3526 20.7229 3.6267C20.9125 3.8933 21 4.2025 21 4.5C21 4.7975 20.9125 5.1067 20.7229 5.3733C20.528 5.6474 20.2415 5.8521 19.8964 5.9467L15.8855 7.0458C15.9603 7.3516 16 7.6712 16 8C16 10.2091 14.2091 12 12 12C9.7909 12 8 10.2091 8 8C8 7.6712 8.0397 7.3516 8.1145 7.0458L5 6.1923L5 10.5C5 11.0523 4.5523 11.5 4 11.5C3.4477 11.5 3 11.0523 3 10.5ZM12 23L6 23C4.8954 23 4 22.1046 4 21C4 17.134 7.134 14 11 14L13 14C16.866 14 20 17.134 20 21C20 22.1046 19.1046 23 18 23Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M13.9547 7.5749L12.7929 7.8933C12.2739 8.0355 11.7261 8.0355 11.2072 7.8934L10.0453 7.575C10.0156 7.7119 10 7.8541 10 8C10 9.1046 10.8954 10 12 10C13.1046 10 14 9.1046 14 8C14 7.8541 13.9844 7.7119 13.9547 7.5749Z" fill="currentColor"/>
    </svg>
  )
}
