import { Link } from 'react-router-dom'
import Bi from '../ui/Bi'
import { useTitle } from '../../lib/useTitle'

export default function NotFound() {
  useTitle('Not found · Shri Surabhi Products')
  return (
    <div className="wrap py-24 md:py-36">
      <p className="eyebrow">404</p>
      <h1 className="display mt-3 text-4xl md:text-6xl">This sack isn't on the shelf.</h1>
      <p className="kn mt-3 text-2xl md:text-3xl">ಈ ಚೀಲ ಕಪಾಟಿನಲ್ಲಿ ಇಲ್ಲ.</p>
      <Link to="/" className="btn btn-solid mt-8"><Bi en="Back to the mill" kn="ಗಿರಣಿಗೆ ಹಿಂತಿರುಗಿ" /></Link>
    </div>
  )
}
