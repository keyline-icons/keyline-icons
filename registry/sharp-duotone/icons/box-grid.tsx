import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxGrid({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12.4362 1.1002L22.4362 5.9479C22.781 6.115 23 6.4645 23 6.8477L23 17.1523C23 17.5355 22.781 17.885 22.4362 18.0521L12.4362 22.8998C12.3002 22.9657 12.1511 23 12 23C11.8489 23 11.6998 22.9657 11.5638 22.8998L1.5638 18.0521C1.219 17.885 1 17.5355 1 17.1523L1 6.8477C1 6.4645 1.219 6.115 1.5638 5.9479L11.5638 1.1002C11.6998 1.0343 11.8489 1 12 1C12.1511 1 12.3002 1.0343 12.4362 1.1002Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M12 3.1113L14.7362 4.4378L12 5.8059L9.2638 4.4378ZM17.0068 5.5385L19.7638 6.875L16.9932 8.3025L14.2361 6.9239ZM6.9932 5.5385L9.7639 6.9239L7.0068 8.3025L4.2362 6.875ZM12 8.0419L14.7907 9.4373L12 10.8751L9.2093 9.4373ZM21 13.618L18 15.118L18 17.9801L16 18.9496L16 16.118L12 18.118L8 16.118L8 18.9496L6 17.9801L6 15.118L3 13.618L3 11.382L6 12.882L6 10.0336L8 11.064L8 13.882L12 15.882L16 13.882L16 11.064L18 10.0336L18 12.882L21 11.382Z" fill="currentColor"/>
    </svg>
  )
}
