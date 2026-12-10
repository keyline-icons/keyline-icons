import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileCss({ size = 24, ...props }: IconProps) {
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
      <path d="M6.327 16.2068C5.8934 15.455 5.0088 15.0884 4.1705 15.313C3.3322 15.5377 2.7495 16.2976 2.75 17.1655L2.75 20.3321C2.7495 21.2 3.3322 21.9599 4.1705 22.1846C5.0088 22.4093 5.8934 22.0426 6.327 21.2908M13.916 16.5318C13.629 15.7158 12.862 15.2488 12 15.2488C10.946 15.2488 10.083 16.0658 10.083 17.1158C10.083 19.5658 13.916 17.9318 13.916 20.3818C13.916 21.4318 13.054 22.2488 12 22.2488C11.137 22.2488 10.37 21.7818 10.083 20.9658M21.25 16.5318C20.963 15.7158 20.196 15.2488 19.334 15.2488C18.28 15.2488 17.417 16.0658 17.417 17.1158C17.417 19.5658 21.25 17.9318 21.25 20.3818C21.25 21.4318 20.388 22.2488 19.334 22.2488C18.471 22.2488 17.705 21.7818 17.417 20.9658" strokeWidth={1.5 * k}/>
    </svg>
  )
}
