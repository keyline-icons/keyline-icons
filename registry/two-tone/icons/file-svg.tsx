import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileSvg({ size = 24, ...props }: IconProps) {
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
      <path d="M6.5829 16.533C6.2959 15.717 5.5289 15.25 4.667 15.25C3.612 15.25 2.75 16.067 2.75 17.117C2.75 19.567 6.5829 17.933 6.5829 20.383C6.5829 21.433 5.7209 22.25 4.667 22.25C3.804 22.25 3.038 21.783 2.75 20.967M10.0829 15.25L11.9995 22.25L13.9161 15.25M20.9937 16.208C20.5601 15.4562 19.6755 15.0896 18.8372 15.3142C17.9989 15.5389 17.4162 16.2988 17.4167 17.1667L17.4167 20.3333C17.4167 21.3919 18.2748 22.25 19.3334 22.25C20.3919 22.25 21.25 21.3919 21.25 20.3333L21.25 19.1L20.0167 19.1" strokeWidth={1.5 * k}/>
    </svg>
  )
}
