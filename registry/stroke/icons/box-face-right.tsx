import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxFaceRight({ size = 24, ...props }: IconProps) {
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
      <path d="M12.542 11.7208C12.2092 11.8922 12 12.2353 12 12.6097L12 20.9986C12 21.7607 12.8184 22.2427 13.4849 21.8731L20.9698 17.7235C21.6055 17.371 22 16.7013 22 15.9743L22 8.4879C22 7.7392 21.2075 7.256 20.542 7.5989ZM17.6073 4.6109L12.9075 2.2178C12.3373 1.9274 11.6627 1.9274 11.0925 2.2178L3.0925 6.2914C2.4221 6.6328 2 7.3214 2 8.0737L2 15.9743C2 16.7013 2.3945 17.371 3.0302 17.7235L8 20.4787M8.4442 10.168L2.3084 7.0066"/>
    </svg>
  )
}
