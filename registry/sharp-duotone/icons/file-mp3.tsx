import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileMp3({ size = 24, ...props }: IconProps) {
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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M13 1L14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 9L13 9ZM15 4.4142L15 7L17.5858 7Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M1.75 23L1.75 15.25L4.3462 19.59L6.9423 15.25L6.9423 23M10.442 23L10.442 15.25L12.566 15.25C13.6871 15.25 14.596 16.1589 14.596 17.28C14.596 18.4011 13.6871 19.31 12.566 19.31L10.442 19.31M17.658 15.25L22.042 15.25L20.069 18.05C21.523 18.05 22.25 19.1 22.25 20.15C22.25 21.317 21.315 22.25 20.173 22.25C19.238 22.25 18.511 21.783 18.096 21.083L17.9861 20.8977" strokeWidth={1.5 * k}/>
    </svg>
  )
}
