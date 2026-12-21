"use client"

import Link from "next/link"

import { SceneIcon } from "@/components/icon-scene"

/**
 * Every icon in one app, each a link to its own page.
 *
 * A client component for its weight alone: the page has some 300 of these
 * tiles, and markup built on the server is sent twice, once as HTML and once
 * for React. This way the second copy is a name and an address. The links are
 * in the HTML either way.
 */
export function IconRow({
  label,
  links,
}: {
  label: string
  links: readonly (readonly [name: string, href: string])[]
}) {
  return (
    <ul
      aria-label={label}
      className="mt-4 flex flex-wrap justify-center gap-1.5 [&_a]:flex [&_a]:size-9 [&_a]:items-center [&_a]:justify-center [&_a]:rounded-lg [&_a]:bg-muted [&_a]:transition-colors [&_a]:hover:bg-muted-hover"
    >
      {links.map(([name, href]) => (
        <li key={name}>
          <Link
            href={href}
            prefetch={false}
            title={name}
            aria-label={`${name} icon`}
          >
            <SceneIcon name={name} size={18} />
          </Link>
        </li>
      ))}
    </ul>
  )
}
