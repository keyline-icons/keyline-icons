import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CableCar({ size = 24, ...props }: IconProps) {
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
      <path d="M12 9H16C18.209 9 20 10.7908 20 13V15V18C20 20.2092 18.209 22 16 22H8C5.791 22 4 20.2092 4 18V15V13C4 10.7908 5.791 9 8 9H12Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M6 13C6 11.8954 6.895 11 8 11H11V14H6V13ZM13 11H16C17.105 11 18 11.8954 18 13V14H13V11ZM11 9V6.2198L2.196 7.9806C1.655 8.0889 1.128 7.7377 1.019 7.1961C0.911 6.6546 1.262 6.1277 1.804 6.0194L11.784 4.0233C11.797 4.0206 11.809 4.0182 11.821 4.0159L21.804 2.0194C22.345 1.9111 22.872 2.2623 22.981 2.8039C23.089 3.3454 22.738 3.8723 22.196 3.9806L13 5.8198V9H12H11Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
