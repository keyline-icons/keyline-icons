import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function StoreCheck({ size = 24, ...props }: IconProps) {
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
      <path d="M6 22L12 22C12.5523 22 13 21.5523 13 21C13 20.4477 12.5523 20 12 20L8 20L8 15C8 14.4477 8.4477 14 9 14L12.536 14C12.8939 14 13.2079 13.8119 13.3846 13.5293C13.899 12.6164 14.8775 12 16 12L20.012 12C20.5588 11.9936 21 11.5484 21 11.0001L21 10.6623C22.2214 10.0829 23 8.8519 23 7.5L23 6.362C23 5.8942 22.836 5.4411 22.5364 5.0817L20.5681 2.7196C20.1881 2.2636 19.6252 2 19.0316 2L4.9684 2C4.3748 2 3.8119 2.2636 3.4319 2.7196L1.4636 5.0817C1.164 5.4411 1 5.8942 1 6.362L1 7.5C1 8.8519 1.7786 10.0829 3 10.6623L3 19C3 20.6569 4.3431 22 6 22Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M19.5 10C18.8281 10 18.1845 9.7296 17.7143 9.2496C17.5262 9.0577 17.2688 8.9495 17 8.9495C16.7312 8.9495 16.4738 9.0577 16.2857 9.2496C15.8155 9.7296 15.1719 10 14.5 10C13.8281 10 13.1845 9.7296 12.7143 9.2496C12.5262 9.0577 12.2688 8.9495 12 8.9495C11.7312 8.9495 11.4738 9.0577 11.2857 9.2496C10.8155 9.7296 10.1719 10 9.5 10C8.8281 10 8.1845 9.7296 7.7143 9.2496C7.5262 9.0577 7.2688 8.9495 7 8.9495C6.7312 8.9495 6.4738 9.0577 6.2857 9.2496C5.8155 9.7296 5.1719 10 4.5 10M7 8.9495L7 6.362M12 8.9495L12 6.362M17 8.9495L17 6.362M16 18L18 20L22 16"/>
    </svg>
  )
}
