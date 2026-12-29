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
      <path d="M8.0859 19.4176L6.8253 20.7178C6.6502 20.8985 6.4126 21 6.1649 21L4.5 21C3.8975 21 3.3535 20.6395 3.1187 20.0847C2.8838 19.5299 3.0037 18.8884 3.4231 18.4559L5.0548 16.7728M9.3274 9.3274L7.5096 10.7132C7.3684 10.8208 7.285 10.9913 7.285 11.1724L7.285 11.5401C7.285 12.9708 6.386 13.9839 5.4052 14.9956C5.2195 15.1871 5.2195 15.4976 5.4052 15.6891L8.6979 19.0854C8.8836 19.277 9.1846 19.277 9.3703 19.0854C10.3511 18.0738 11.3333 17.1464 12.7204 17.1464L13.0768 17.1464C13.2525 17.1464 13.4177 17.0605 13.5221 16.9148L14.9384 14.9384M17.2998 11.643L20.8171 6.7346C21.0919 6.3511 21.0533 5.8179 20.7264 5.4807L18.5949 3.2822C18.268 2.945 17.7511 2.9052 17.3793 3.1887L12.5371 6.8803M2 2L22 22"/>
    </svg>
  )
}
