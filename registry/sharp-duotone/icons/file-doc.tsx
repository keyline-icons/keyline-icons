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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M13 1L14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 9L13 9ZM15 4.4142L15 7L17.5858 7Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M2.75 15.2488L4.693 15.2488C5.7661 15.2488 6.6361 16.1069 6.6361 17.1655L6.6361 20.3321C6.6361 21.3907 5.7661 22.2488 4.693 22.2488L2.75 22.2488ZM12.1269 15.2488C13.2 15.2488 14.07 16.1069 14.07 17.1655L14.07 20.3321C14.07 21.3907 13.2 22.2488 12.1269 22.2488C11.0538 22.2488 10.1839 21.3907 10.1839 20.3321L10.1839 17.1655C10.1839 16.1069 11.0538 15.2488 12.1269 15.2488ZM21.3526 16.3908L21.245 16.2068C20.8055 15.455 19.9086 15.0884 19.0588 15.313C18.209 15.5377 17.6183 16.2976 17.6188 17.1655L17.6188 20.3321C17.6183 21.2 18.209 21.9599 19.0588 22.1846C19.9086 22.4093 20.8055 22.0426 21.245 21.2908L21.3526 21.1068" strokeWidth={1.5 * k}/>
    </svg>
  )
}
