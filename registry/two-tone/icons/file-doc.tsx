import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileDoc({ size = 24, ...props }: IconProps) {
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
      <path d="M2.75 15.2488L4.6936 15.2488C5.767 15.2488 6.6371 16.1069 6.6371 17.1655L6.6371 20.3321C6.6371 21.3907 5.767 22.2488 4.6936 22.2488L2.75 22.2488ZM12.1295 15.2488C13.2029 15.2488 14.073 16.1069 14.073 17.1655L14.073 20.3321C14.073 21.3907 13.2029 22.2488 12.1295 22.2488C11.0561 22.2488 10.1859 21.3907 10.1859 20.3321L10.1859 17.1655C10.1859 16.1069 11.0561 15.2488 12.1295 15.2488ZM21.25 16.2068C20.8103 15.455 19.9133 15.0884 19.0632 15.313C18.2132 15.5377 17.6223 16.2976 17.6228 17.1655L17.6228 20.3321C17.6223 21.2 18.2132 21.9599 19.0632 22.1846C19.9133 22.4093 20.8103 22.0426 21.25 21.2908" strokeWidth={1.5 * k}/>
    </svg>
  )
}
