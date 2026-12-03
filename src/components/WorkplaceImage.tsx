export type WorkplacePhoto = {
  file: string
  alt: string
}

type WorkplaceImageProps = {
  photo?: WorkplacePhoto
  className?: string
  priority?: boolean
}

export default function WorkplaceImage({ photo, className = '', priority = false }: WorkplaceImageProps) {
  if (!photo) return null

  return (
    <div className={`workplace-image ${className}`}>
      <img
        src={`${import.meta.env.BASE_URL}images/${photo.file}`}
        alt={photo.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
      />
    </div>
  )
}
