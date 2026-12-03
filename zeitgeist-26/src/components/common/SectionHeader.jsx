/** Eyebrow + heading + optional lead, used to open every content section. */
function SectionHeader({ eyebrow, title, lead, as: Tag = 'h2', id, center = false }) {
  return (
    <header style={center ? { textAlign: 'center', display: 'grid', justifyItems: 'center' } : undefined}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag className="heading" id={id}>
        {title}
      </Tag>
      {lead && (
        <p className="lead" style={center ? { marginInline: 'auto' } : undefined}>
          {lead}
        </p>
      )}
    </header>
  )
}

export default SectionHeader
