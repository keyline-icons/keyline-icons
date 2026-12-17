import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileCs({ size = 24, ...props }: IconProps) {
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
      <path d="M10.0519 16.5568L9.9465 16.3741C9.4375 15.4917 8.3992 15.0614 7.4152 15.325C6.4312 15.5886 5.7472 16.4805 5.7475 17.4991L5.7475 19.9991C5.7472 21.0178 6.4312 21.9096 7.4152 22.1733C8.3992 22.4369 9.4375 22.0065 9.9465 21.1241L10.0519 20.9415M18.3093 16.6818L18.2475 16.5321C17.9105 15.7161 17.0095 15.2491 15.9975 15.2491C14.7595 15.2491 13.7475 16.0661 13.7475 17.1161C13.7475 19.5661 18.2475 17.9321 18.2475 20.3821C18.2475 21.4321 17.2355 22.2491 15.9975 22.2491C14.9855 22.2491 14.0855 21.7821 13.7475 20.9661L13.6854 20.8162" strokeWidth={1.5 * k}/>
    </svg>
  )
}
