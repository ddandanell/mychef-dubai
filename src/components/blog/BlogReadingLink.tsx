import { Link, useLocation } from 'react-router'
import notes from '@/content/blogReadingLinks.json'
import { inquiryHref } from '@/lib/inquiry'

type Note = { before: string; label: string; href: string; after?: string }
/** A short, editor-written connection to the next useful planning resource. */
export default function BlogReadingLink({ section }: { section: string }) {
  const { pathname } = useLocation()
  const entry = (notes as Record<string, Record<string, Note | Note[]>>)[pathname]?.[section]
  if (!entry) return null
  const reading = Array.isArray(entry) ? entry : [entry]
  return <>{reading.map(note => {
    const href = note.href === '/inquiry' ? inquiryHref(pathname) : note.href
    return <p className="blog-reading-note" key={note.href}>{note.before}<Link className="blog-context-link" to={href}>{note.label}</Link>{note.after || '.'}</p>
  })}</>
}
