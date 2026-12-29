import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HighlighterOff({ size = 24, ...props }: IconProps) {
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
      <path d="M8.6139 8.6139L6.9033 9.918C6.5081 10.219 6.285 10.6868 6.285 11.1724L6.285 11.5401C6.285 12.0283 6.1364 12.4585 5.8637 12.8969C5.5791 13.3546 5.1786 13.7927 4.6872 14.2995C4.1255 14.8788 4.1255 15.8059 4.6873 16.3853L7.9799 19.7815C8.5584 20.3783 9.5098 20.3783 10.0884 19.7814C10.5804 19.2739 11.004 18.8622 11.4448 18.5705C11.8659 18.2919 12.2692 18.1464 12.7204 18.1464L13.0768 18.1464C13.5824 18.1464 14.0472 17.8989 14.335 17.4973L15.6551 15.6551ZM21.6299 7.3171C22.1846 6.5431 22.1101 5.4714 21.4444 4.7847L19.3129 2.5861C18.6359 1.8878 17.5505 1.8007 16.773 2.3934L11.9308 6.085C11.7014 6.26 11.5587 6.5255 11.5394 6.8133C11.5201 7.1012 11.626 7.3834 11.83 7.5874L16.5927 12.3501C16.8004 12.5577 17.0888 12.6636 17.3815 12.6396C17.6742 12.6156 17.9416 12.4642 18.1127 12.2254Z" fill="currentColor" stroke="none"/>
      <path d="M8.0859 19.4176L6.8253 20.7178C6.6502 20.8985 6.4126 21 6.1649 21L4.5 21C3.8975 21 3.3535 20.6395 3.1187 20.0847C2.8838 19.5299 3.0037 18.8884 3.4231 18.4559L5.0548 16.7728M2 2L22 22"/>
    </svg>
  )
}
