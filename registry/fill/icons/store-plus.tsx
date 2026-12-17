import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function StorePlus({ size = 24, ...props }: IconProps) {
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
      <path d="M6 22L12 22C12.5523 22 13 21.5523 13 21C13 20.4477 12.5523 20 12 20L8 20L8 15C8 14.4477 8.4477 14 9 14L12.536 14C12.8939 14 13.2079 13.8119 13.3846 13.5293C13.899 12.6164 14.8775 12 16 12L20.012 12C20.5588 11.9936 21 11.5484 21 11.0001L21 10.6623C22.2214 10.0829 23 8.8519 23 7.5L23 6.362C23 5.8942 22.836 5.4411 22.5364 5.0817L20.5681 2.7196C20.1881 2.2636 19.6252 2 19.0316 2L4.9684 2C4.3748 2 3.8119 2.2636 3.4319 2.7196L1.4636 5.0817C1.164 5.4411 1 5.8942 1 6.362L1 7.5C1 8.8519 1.7786 10.0829 3 10.6623L3 19C3 20.6569 4.3431 22 6 22ZM3 7.5C3 8.3284 3.6716 9 4.5 9C5.3284 9 6 8.3284 6 7.5L6 6.362C6 5.8098 6.4477 5.362 7 5.362C7.5523 5.362 8 5.8098 8 6.362L8 7.5C8 8.3284 8.6716 9 9.5 9C10.3284 9 11 8.3284 11 7.5L11 6.362C11 5.8098 11.4477 5.362 12 5.362C12.5523 5.362 13 5.8098 13 6.362L13 7.5C13 8.3284 13.6716 9 14.5 9C15.3284 9 16 8.3284 16 7.5L16 6.362C16 5.8098 16.4477 5.362 17 5.362C17.5523 5.362 18 5.8098 18 6.362L18 7.5C18 8.3284 18.6716 9 19.5 9C20.3284 9 21 8.3284 21 7.5L21 6.362L19.0316 4L4.9684 4L3 6.362Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M19 15L19 21M16 18L22 18"/>
    </svg>
  )
}
