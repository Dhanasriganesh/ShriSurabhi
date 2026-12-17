import { Link } from 'react-router-dom'
import PageHeader from '../ui/PageHeader'
import { useTitle } from '../../lib/useTitle'

const promises = [
  { title: 'We mill it', copy: 'The stones are ours. Grain comes in whole, flour leaves in a sack with our name.' },
  { title: 'We sell it', copy: 'You are buying from the manufacturer. The price on the shelf is the mill price.' },
  { title: 'Stone, not haste', copy: 'The chakki is kept slow so the meal stays cool and the grain still smells like itself.' },
  { title: 'Eight grains', copy: 'Wheat, jowar, ragi, bajra, rice, besan, maida and a four-grain blend. That is the range.' },
]

export default function About() {
  useTitle('The Mill · Shri Surabhi Flours')
  return (
    <div className="pb-20">
      <PageHeader
        eyebrow="The mill"
        title="A flour mill that sells its own flour."
        lede="Shri Surabhi is the manufacturer and the seller. The hopper, the stones and the sack all sit on the same floor."
      />
      <div className="wrap grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-start">
        <div className="space-y-5 text-lg leading-relaxed text-ink/80">
          <p>
            Most atta travels. It is milled somewhere, packed somewhere else, and sold by someone who never saw the grain. We kept the short road: clean the grain, grind it on stone, sack it, and send it to the kitchen that asked for it.
          </p>
          <p>
            Wheat and maida sit beside the millets — jowar, ragi, bajra — plus rice flour, besan, and a multigrain blend of the four we use most. Each one is milled for the way it is cooked, not forced into the same texture.
          </p>
          <p>
            Homes order by the kilo. Shops and kitchens that need more than 50 kg can write to the mill desk with the grain, the weight and the city.
          </p>
        </div>
        <aside className="border border-line bg-foam p-6">
          <p className="eyebrow">A sack, in order</p>
          <ol className="mt-4 space-y-4 text-sm leading-relaxed text-ink/75">
            <li><strong className="text-ink">Clean.</strong> Grain is checked before it reaches the hopper.</li>
            <li><strong className="text-ink">Grind.</strong> Stone on stone, slow enough to stay cool.</li>
            <li><strong className="text-ink">Leave it alone.</strong> Nothing is mixed in to stretch the sack.</li>
            <li><strong className="text-ink">Pack.</strong> The flour is weighed and closed on this floor.</li>
          </ol>
        </aside>
      </div>
      <div className="wrap mt-16 grid gap-5 md:grid-cols-2">
        {promises.map((item) => (
          <article key={item.title} className="border border-line p-6">
            <h2 className="font-display text-3xl">{item.title}</h2>
            <p className="mt-3 text-ink/70">{item.copy}</p>
          </article>
        ))}
      </div>
      <div className="wrap mt-16 bg-ink px-6 py-10 text-cream md:px-10">
        <h2 className="display text-4xl md:text-5xl">Ask the mill directly.</h2>
        <p className="mt-3 max-w-lg text-cream/75">Orders, wholesale, or a question about which flour belongs in the dough.</p>
        <Link to="/contact" className="btn btn-brass mt-6">Contact the desk</Link>
      </div>
    </div>
  )
}
