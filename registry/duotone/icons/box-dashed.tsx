import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxDashed({ size = 24, ...props }: IconProps) {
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
      <path d="M8.7922 3.3891L11.0925 2.2178C11.6627 1.9274 12.3373 1.9274 12.9075 2.2178L15.2078 3.3891M19.2384 5.4415L20.9075 6.2914C21.5779 6.6328 22 7.3214 22 8.0737L22 9.95M22 14.05L22 15.9263C22 16.6786 21.5779 17.3672 20.9075 17.7086L19.2384 18.5585M15.2078 20.6109L12.9075 21.7822C12.3373 22.0726 11.6627 22.0726 11.0925 21.7822L8.7922 20.6109M4.7616 18.5585L3.0925 17.7086C2.4221 17.3672 2 16.6786 2 15.9263L2 14.05M2 9.95L2 8.0737C2 7.3214 2.4221 6.6328 3.0925 6.2914L4.7616 5.4415" strokeOpacity="0.4"/>
      <path d="M7.9108 9.8931L12 12M12 12L16.0892 9.8931M12 12L12 16.6"/>
    </svg>
  )
}
