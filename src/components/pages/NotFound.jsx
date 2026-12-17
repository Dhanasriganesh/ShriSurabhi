import { Link } from 'react-router-dom'
import { useTitle } from '../../lib/useTitle'

export default function NotFound() {
  useTitle('Not found · Shri Surabhi Flours')
  return (
    <div className="wrap py-36">
      <p className="eyebrow">404</p>
      <h1 className="display mt-3 text-5xl md:text-6xl">This sack isn't on the shelf.</h1>
      <Link to="/" className="btn btn-solid mt-8">Back to the mill</Link>
    </div>
  )
}
