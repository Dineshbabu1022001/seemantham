type Props = { count?: number; className?: string }

export function FloatingPetals({ count = 6, className = 'a-floating-petals' }: Props) {
  return (
    <div className={className} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  )
}