/** Image in an arch-shaped frame (rounded top), with a soft cream backdrop. */
export default function ArchImage({
  src,
  alt,
  className = '',
  imgClassName = 'object-cover',
  bg = 'bg-gradient-to-b from-[#f6e6c6] to-[#fbefd9]',
  eager = false,
  zoom = true,
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-arch border border-gold/60 ${bg} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full ${imgClassName} ${zoom ? 'zoom-img' : ''}`}
      />
      <span className="pointer-events-none absolute inset-2 rounded-arch border border-white/50" aria-hidden="true" />
    </div>
  );
}
