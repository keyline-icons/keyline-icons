import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HeartDollarSign({ size = 24, ...props }: IconProps) {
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
      <path d="M16 2C19.0916 2 21.7579 3.9477 22.6673 6.6836C22.6998 6.7859 22.7171 6.8926 22.7171 7C22.7171 7.5523 22.2694 8 21.7171 8L16 8C14.3431 8 13 9.3431 13 11L13 21C13 21.5523 12.5523 22 12 22C11.762 22 11.5316 21.9152 11.3506 21.7607C9.1622 19.8917 6.5418 17.9769 4.5781 15.9922C2.582 13.9747 1 11.6443 1 8.75C1 4.9823 4.1744 2 8 2C9.4851 2 10.828 2.4608 12 3.2539C13.172 2.4608 14.5149 2 16 2Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M12 21C7.4376 17.1033 2 13.75 2 8.75C2 5.5743 4.6862 3 8 3C9.5 3 10.8426 3.5459 12 4.5C13.1574 3.5459 14.5 3 16 3C18.6771 3 20.9445 4.6801 21.7171 7M21.5 12L18 12C16.8954 12 16 12.8954 16 14C16 15.1046 16.8954 16 18 16L20 16C21.1046 16 22 16.8954 22 18C22 19.1046 21.1046 20 20 20L16.5 20M19 11L19 12M19 20L19 21"/>
    </svg>
  )
}
