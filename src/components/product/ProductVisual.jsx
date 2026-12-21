import FlourMark from '../ui/FlourMark'
import { photoFor } from '../../data/photos'

export default function ProductVisual({ product, className = '', markClassName = 'h-36' }) {
  const photo = photoFor(product)
  if (photo) {
    return (
      <img
        src={photo}
        alt={product.name}
        className={`object-contain ${className}`}
      />
    )
  }
  return <FlourMark color={product.color} className={markClassName} />
}
