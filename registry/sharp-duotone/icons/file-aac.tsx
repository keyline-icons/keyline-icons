import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileAac({ size = 24, ...props }: IconProps) {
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
      <path d="M2.7347 22.3478L4.1911 15.2488L5.2046 15.2488L6.6603 22.3477M3.0712 20.7088L6.3245 20.7088M10.1666 22.3478L11.623 15.2488L12.6365 15.2488L14.0922 22.3477M10.5031 20.7088L13.7564 20.7088M21.3525 16.3907L21.245 16.2068C20.8056 15.455 19.909 15.0884 19.0594 15.313C18.2098 15.5377 17.6193 16.2976 17.6198 17.1655L17.6198 20.3321C17.6193 21.2 18.2098 21.9599 19.0594 22.1846C19.909 22.4093 20.8056 22.0426 21.245 21.2908L21.3525 21.1069" strokeWidth={1.5 * k}/>
    </svg>
  )
}
