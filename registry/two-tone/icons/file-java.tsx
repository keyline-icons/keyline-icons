import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileJava({ size = 24, ...props }: IconProps) {
  const k = (Number(props.strokeWidth ?? 2) || 2) / 2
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
      <path d="M14 1C14.2652 1 14.5195 1.1054 14.707 1.293L20.707 7.293C20.8946 7.4805 21 7.7348 21 8V11C21 11.5523 20.5523 12 20 12H4C3.4477 12 3 11.5523 3 11V6C3 3.2386 5.2386 1 8 1H14Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M4 11V6C4 3.79086 5.79086 2 8 2H14L20 8V11M14 2V5C14 6.65685 15.3431 8 17 8H20"/>
      <path d="M4.2561 15.25L4.2561 21C4.2561 21.6904 3.6951 22.25 3.0031 22.25C2.311 22.25 1.75 21.6904 1.75 21M7.6644 22.25L8.9175 15.25L9.9199 15.25L11.173 22.25M7.9401 20.71L10.8973 20.71M13.5287 15.25L14.9572 22.25L16.3857 15.25M18.7414 22.25L19.9945 15.25L20.9969 15.25L22.25 22.25M19.0171 20.71L21.9743 20.71" strokeWidth={1.5 * k}/>
    </svg>
  )
}
