import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BookOpenSparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M12 8C12 5.7909 10.2091 4 8 4L2 4L2 17L9 17C10.6569 17 12 18.3431 12 20Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M14.6668 16.935L14 17.1707C12.8348 17.5825 12 18.6937 12 20C12 18.3431 10.6569 17 9 17L2 17L2 4L8 4C10.2091 4 12 5.7909 12 8C12 5.7909 13.7909 4 16 4L22 4L22 13M12 8L12 20"/>
      <path d="M20.4119 15.2804L21.0647 16.9353L22.7196 17.5881C22.8888 17.6548 23 17.8182 23 18C23 18.1818 22.8888 18.3452 22.7196 18.4119L21.0647 19.0647L20.4119 20.7196C20.3452 20.8888 20.1818 21 20 21C19.8182 21 19.6548 20.8888 19.5881 20.7196L18.9353 19.0647L17.2804 18.4119C17.1112 18.3452 17 18.1818 17 18C17 17.8182 17.1112 17.6548 17.2804 17.5881L18.9353 16.9353L19.5881 15.2804C19.6548 15.1112 19.8182 15 20 15C20.1818 15 20.3452 15.1112 20.4119 15.2804Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M17.2746 10.6869L17.7098 11.7902L18.8131 12.2254C18.9259 12.2698 19 12.3788 19 12.5C19 12.6212 18.9259 12.7302 18.8131 12.7746L17.7098 13.2098L17.2746 14.3131C17.2302 14.4259 17.1212 14.5 17 14.5C16.8788 14.5 16.7698 14.4259 16.7254 14.3131L16.2902 13.2098L15.1869 12.7746C15.0741 12.7302 15 12.6212 15 12.5C15 12.3788 15.0741 12.2698 15.1869 12.2254L16.2902 11.7902L16.7254 10.6869C16.7698 10.5741 16.8788 10.5 17 10.5C17.1212 10.5 17.2302 10.5741 17.2746 10.6869Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
    </svg>
  )
}
