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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M13 1L14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 9L13 9ZM15 4.4142L15 7L17.5858 7Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M6.4313 16.3894L6.326 16.2068C5.8926 15.455 5.0082 15.0884 4.1701 15.313C3.3321 15.5377 2.7495 16.2976 2.75 17.1655L2.75 20.3321C2.7495 21.2 3.3321 21.9599 4.1701 22.1846C5.0082 22.4093 5.8926 22.0426 6.326 21.2908L6.4313 21.1082M13.9605 16.6668L13.913 16.5318C13.6261 15.7158 12.8593 15.2488 11.9975 15.2488C10.9438 15.2488 10.081 16.0658 10.081 17.1158C10.081 19.5658 13.913 17.9318 13.913 20.3818C13.913 21.4318 13.0512 22.2488 11.9975 22.2488C11.1347 22.2488 10.3679 21.7818 10.081 20.9658L10.0335 20.8308M21.2925 16.6668L21.245 16.5318C20.9581 15.7158 20.1913 15.2488 19.3295 15.2488C18.2758 15.2488 17.413 16.0658 17.413 17.1158C17.413 19.5658 21.245 17.9318 21.245 20.3818C21.245 21.4318 20.3832 22.2488 19.3295 22.2488C18.4668 22.2488 17.701 21.7818 17.413 20.9658L17.3653 20.8305" strokeWidth={1.5 * k}/>
    </svg>
  )
}
