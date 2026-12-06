import './SectionHeader.css'

/**
 * Consistent section heading block with mono index/eyebrow, display title,
 * and optional supporting description.
 */
export function SectionHeader({
  eyebrow,
  title,
  accentWord,
  description,
  align = 'left',
}) {
  return (
    <div className={`section-header section-header--${align}`}>
      {eyebrow && (
        <span className="section-header__eyebrow">
          <span className="section-header__dot" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="section-header__title">
        {title}{' '}
        {accentWord && (
          <span className="section-header__accent">{accentWord}</span>
        )}
      </h2>
      {description && (
        <p className="section-header__description">{description}</p>
      )}
    </div>
  )
}
