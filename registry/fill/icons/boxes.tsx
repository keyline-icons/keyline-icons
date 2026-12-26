import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Boxes({ size = 24, ...props }: IconProps) {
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
      <path d="M14.0528 20.7624L12.0001 19.736L7.8944 21.7888C7.3314 22.0704 6.6686 22.0704 6.1055 21.7888L2.1056 19.7888C1.428 19.45 1 18.7575 1 18L1 13.868C1 13.1105 1.428 12.418 2.1056 12.0792L6 10.132L6 6C6 5.2425 6.428 4.55 7.1056 4.2112L11.1056 2.2112C11.6686 1.9296 12.3314 1.9296 12.8945 2.2112L16.8944 4.2112C17.572 4.55 18 5.2425 18 6L18 10.132L21.8944 12.0792C22.572 12.418 23 13.1105 23 13.868L23 18C23 18.7575 22.572 19.45 21.8944 19.7888L17.8944 21.7888C17.3314 22.0704 16.6686 22.0704 16.1055 21.7888ZM12 4L9.2361 5.382L12 6.764L14.7639 5.382ZM7 11.868L4.2361 13.25L7 14.632L9.7639 13.25ZM17 11.868L14.2361 13.25L17 14.632L19.7639 13.25Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
