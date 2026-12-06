import { useEffect, useState } from 'react'
import { Maximize2, X } from 'lucide-react'
import { GALLERY_ITEMS } from '../../data/gymData'
import { SectionHeader } from '../common/SectionHeader'
import './Gallery.css'

const CATEGORIES = ['All', ...new Set(GALLERY_ITEMS.map((item) => item.category))]

/**
 * Interactive facility gallery with category filters and modal lightbox preview.
 */
export function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedItem, setSelectedItem] = useState(null)

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory)

  useEffect(() => {
    if (!selectedItem) return undefined
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedItem(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedItem])

  return (
    <section id="gallery" className="section section--alt">
      <div className="container">
        <div className="gallery__header-row">
          <SectionHeader
            eyebrow="05 / Training Gallery"
            title="Inside the"
            accentWord="Training Floor"
            description="Editorial photography highlighting strength zones, 1-on-1 coaching, cardio endurance, and group conditioning."
          />

          <div
            className="gallery__filters"
            role="tablist"
            aria-label="Filter gallery by zone"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`gallery__filter-btn ${
                  activeCategory === category
                    ? 'gallery__filter-btn--active'
                    : ''
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`gallery__grid ${
            activeCategory !== 'All' ? 'gallery__grid--filtered' : ''
          }`}
        >
          {filteredItems.map((item) => (
            <figure
              key={item.id}
              className={`gallery__card ${
                activeCategory === 'All' && item.span === 'wide'
                  ? 'gallery__card--wide'
                  : ''
              }`}
            >
              <button
                type="button"
                className="gallery__trigger"
                onClick={() => setSelectedItem(item)}
                aria-label={`Inspect ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={item.alt || item.title}
                  className="gallery__img"
                  loading="lazy"
                  decoding="async"
                />
                <span className="gallery__zoom" aria-hidden="true">
                  <Maximize2 size={16} />
                </span>
                <figcaption className="gallery__caption">
                  <span className="gallery__category">{item.category}</span>
                  <strong className="gallery__title">{item.title}</strong>
                  <span className="gallery__sub">{item.caption}</span>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          className="gallery__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="gallery__lightbox-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="gallery__lightbox-close"
              onClick={() => setSelectedItem(null)}
              aria-label="Close image preview"
            >
              <X size={20} />
            </button>
            <img
              src={selectedItem.image}
              alt={selectedItem.alt || selectedItem.title}
              className="gallery__lightbox-img"
            />
            <div className="gallery__lightbox-meta">
              <span className="gallery__category">{selectedItem.category}</span>
              <h3>{selectedItem.title}</h3>
              <p>{selectedItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
