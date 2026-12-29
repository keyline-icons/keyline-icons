import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function EighthNoteSparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M10 18C10 20.0711 8.0711 22 6 22C3.9289 22 2 20.0711 2 18C2 15.9289 3.9289 14 6 14C8.0711 14 10 15.9289 10 18Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M9 18C9 19.6569 7.6569 21 6 21C4.3431 21 3 19.6569 3 18C3 16.3431 4.3431 15 6 15C7.6569 15 9 16.3431 9 18ZM9 18L9 4C9 3.4477 9.4477 3 10 3C10.2652 3 10.5196 3.1054 10.7071 3.2929L15 7.5858L15 12"/>
      <path d="M18.5492 14.3739L19.4196 16.5804L21.6261 17.4508C21.8518 17.5397 22 17.7576 22 18C22 18.2424 21.8518 18.4603 21.6261 18.5492L19.4196 19.4196L18.5492 21.6261C18.4603 21.8518 18.2424 22 18 22C17.7576 22 17.5397 21.8518 17.4508 21.6261L16.5804 19.4196L14.3739 18.5492C14.1482 18.4603 14 18.2424 14 18C14 17.7576 14.1482 17.5397 14.3739 17.4508L16.5804 16.5804L17.4508 14.3739C17.5397 14.1482 17.7576 14 18 14C18.2424 14 18.4603 14.1482 18.5492 14.3739Z" fill="currentColor" stroke="none"/>
      <path d="M20.2746 8.1869L20.7098 9.2902L21.8131 9.7254C21.9259 9.7698 22 9.8788 22 10C22 10.1212 21.9259 10.2302 21.8131 10.2746L20.7098 10.7098L20.2746 11.8131C20.2302 11.9259 20.1212 12 20 12C19.8788 12 19.7698 11.9259 19.7254 11.8131L19.2902 10.7098L18.1869 10.2746C18.0741 10.2302 18 10.1212 18 10C18 9.8788 18.0741 9.7698 18.1869 9.7254L19.2902 9.2902L19.7254 8.1869C19.7698 8.0741 19.8788 8 20 8C20.1212 8 20.2302 8.0741 20.2746 8.1869Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
    </svg>
  )
}
