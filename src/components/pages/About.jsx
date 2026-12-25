import { Link } from 'react-router-dom'
import PageHeader from '../ui/PageHeader'
import Bi from '../ui/Bi'
import Logo from '../ui/Logo'
import { useTitle } from '../../lib/useTitle'

const promises = [
  { title: 'We mill it', titleKn: 'ನಾವೇ ಬೀಸುತ್ತೇವೆ', copy: 'The stones are ours. Grain comes in whole, flour leaves in a sack with our name.', copyKn: 'ಕಲ್ಲುಗಳು ನಮ್ಮವು. ಧಾನ್ಯ ಪೂರ್ಣವಾಗಿ ಬರುತ್ತದೆ, ಹಿಟ್ಟು ನಮ್ಮ ಹೆಸರಿನ ಚೀಲದಲ್ಲಿ ಹೊರಡುತ್ತದೆ.' },
  { title: 'We sell it', titleKn: 'ನಾವೇ ಮಾರುತ್ತೇವೆ', copy: 'You are buying from the manufacturer. The price on the shelf is the mill price.', copyKn: 'ನೀವು ತಯಾರಕರಿಂದಲೇ ಖರೀದಿಸುತ್ತಿದ್ದೀರಿ. ಕಪಾಟಿನ ಬೆಲೆಯೇ ಗಿರಣಿಯ ಬೆಲೆ.' },
  { title: 'Stone, not haste', titleKn: 'ಆತುರವಲ್ಲ, ಕಲ್ಲು', copy: 'The chakki is kept slow so the meal stays cool and the grain still smells like itself.', copyKn: 'ಹಿಟ್ಟು ತಂಪಾಗಿರಲು ಮತ್ತು ಧಾನ್ಯದ ವಾಸನೆ ಉಳಿಯಲು ಚಕ್ಕಿಯನ್ನು ನಿಧಾನವಾಗಿ ಇಡಲಾಗುತ್ತದೆ.' },
  { title: 'The full shelf', titleKn: 'ಪೂರ್ಣ ಕಪಾಟು', copy: 'Wheat, jowar, ragi, bajra, rice, pearl rice, cleaned jowar, besan, maida and a four-grain blend.', copyKn: 'ಗೋಧಿ, ಜೋಳ, ರಾಗಿ, ಸಜ್ಜೆ, ಅಕ್ಕಿ, ಮುತ್ತಿನ ಅಕ್ಕಿ, ಸ್ವಚ್ಛ ಜೋಳ, ಕಡಲೆ, ಮೈದಾ ಮತ್ತು ನಾಲ್ಕು ಧಾನ್ಯಗಳ ಮಿಶ್ರಣ.' },
]

export default function About() {
  useTitle('The Mill · Shri Surabhi Products')
  return (
    <div className="pb-8 md:pb-20">
      <PageHeader
        eyebrow="The mill"
        eyebrowKn="ಗಿರಣಿ"
        title="A flour mill that sells its own flour."
        titleKn="ತನ್ನ ಹಿಟ್ಟನ್ನೇ ಮಾರುವ ಗಿರಣಿ."
        lede="Shri Surabhi is the manufacturer and the seller. The hopper, the stones and the sack all sit on the same floor."
        ledeKn="ಶ್ರೀ ಸುರಭಿ ತಯಾರಕರು ಮತ್ತು ಮಾರಾಟಗಾರರು. ಹಾಪರ್, ಕಲ್ಲುಗಳು ಮತ್ತು ಚೀಲ ಒಂದೇ ನೆಲದ ಮೇಲಿವೆ."
      />
      <div className="wrap mb-6 md:mb-12">
        <Logo size="hero" />
        <p className="kn mt-3 text-base md:mt-4 md:text-lg">ಶ್ರೀ ಸುರಭಿ ಭರವಸೆಯ ಪ್ರತೀಕ</p>
        <p className="mt-1 hidden text-ink/70 md:block">Shri Surabhi, a symbol of trust.</p>
      </div>
      <div className="wrap grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-start md:gap-10">
        <div className="hidden space-y-5 text-lg leading-relaxed text-ink/80 md:block">
          <p>
            Most atta travels. It is milled somewhere, packed somewhere else, and sold by someone who never saw the grain. We kept the short road: clean the grain, grind it on stone, sack it, and send it to the kitchen that asked for it.
          </p>
          <p className="kn text-base">
            ಹೆಚ್ಚಿನ ಹಿಟ್ಟು ಪ್ರಯಾಣಿಸುತ್ತದೆ. ಎಲ್ಲೋ ಬೀಸಿ, ಎಲ್ಲೋ ಪ್ಯಾಕ್ ಮಾಡಿ, ಧಾನ್ಯ ನೋಡದವರು ಮಾರುತ್ತಾರೆ. ನಾವು ಚಿಕ್ಕ ದಾರಿ ಇಟ್ಟುಕೊಂಡಿದ್ದೇವೆ: ಧಾನ್ಯ ಸ್ವಚ್ಛಗೊಳಿಸಿ, ಕಲ್ಲಿನಲ್ಲಿ ಬೀಸಿ, ಚೀಲಕ್ಕೆ ತುಂಬಿ, ಕೇಳಿದ ಅಡುಗೆಮನೆಗೆ ಕಳುಹಿಸುವುದು.
          </p>
          <p>
            Wheat and maida sit beside the millets — jowar, ragi, bajra — plus rice flour, pearl rice flour, cleaned white jowar, besan, and a multigrain blend of the four we use most. Each one is milled for the way it is cooked, not forced into the same texture.
          </p>
          <p className="kn text-base">
            ಗೋಧಿ ಮತ್ತು ಮೈದಾ ಸಿರಿಧಾನ್ಯಗಳ ಪಕ್ಕದಲ್ಲಿವೆ — ಜೋಳ, ರಾಗಿ, ಸಜ್ಜೆ — ಜೊತೆಗೆ ಅಕ್ಕಿ ಹಿಟ್ಟು, ಮುತ್ತಿನ ಅಕ್ಕಿ ಹಿಟ್ಟು, ಸ್ವಚ್ಛ ಬಿಳಿ ಜೋಳ, ಕಡಲೆ ಹಿಟ್ಟು, ಮತ್ತು ನಾವು ಹೆಚ್ಚು ಬಳಸುವ ನಾಲ್ಕು ಧಾನ್ಯಗಳ ಮಿಶ್ರಣ. ಪ್ರತಿಯೊಂದನ್ನೂ ಅದರ ಅಡುಗೆಗೆ ತಕ್ಕಂತೆ ಬೀಸಲಾಗಿದೆ.
          </p>
          <p>
            Homes order by the kilo. Shops and kitchens that need more than 50 kg can write to the mill desk with the grain, the weight and the city.
          </p>
          <p className="kn text-base">
            ಮನೆಗಳು ಕೆಜಿಯಲ್ಲಿ ಆರ್ಡರ್ ಮಾಡುತ್ತವೆ. 50 ಕೆಜಿಗಿಂತ ಹೆಚ್ಚು ಬೇಕಾದ ಅಂಗಡಿ ಮತ್ತು ಅಡುಗೆಮನೆಗಳು ಧಾನ್ಯ, ತೂಕ ಮತ್ತು ಊರನ್ನು ಬರೆದು ಗಿರಣಿ ಕಚೇರಿಗೆ ಕಳುಹಿಸಬಹುದು.
          </p>
        </div>
        <aside className="panel p-3.5 md:p-6">
          <p className="eyebrow">A sack, in order</p>
          <p className="kn mt-1 text-sm">ಚೀಲ, ಕ್ರಮವಾಗಿ</p>
          <ol className="mt-4 space-y-4 text-sm leading-relaxed text-ink/75">
            <li><strong className="text-ink">Clean.</strong> Grain is checked before it reaches the hopper. <span className="kn mt-1 block"><strong>ಸ್ವಚ್ಛ.</strong> ಹಾಪರ್ ತಲುಪುವ ಮೊದಲು ಧಾನ್ಯ ಪರೀಕ್ಷಿಸಲಾಗುತ್ತದೆ.</span></li>
            <li><strong className="text-ink">Grind.</strong> Stone on stone, slow enough to stay cool. <span className="kn mt-1 block"><strong>ಬೀಸುವುದು.</strong> ಕಲ್ಲಿನ ಮೇಲೆ ಕಲ್ಲು, ತಂಪಾಗಿರುವಷ್ಟು ನಿಧಾನ.</span></li>
            <li><strong className="text-ink">Leave it alone.</strong> Nothing is mixed in to stretch the sack. <span className="kn mt-1 block"><strong>ಹಾಗೆಯೇ ಬಿಡುವುದು.</strong> ಚೀಲ ಉದ್ದ ಮಾಡಲು ಏನೂ ಬೆರೆಸುವುದಿಲ್ಲ.</span></li>
            <li><strong className="text-ink">Pack.</strong> The flour is weighed and closed on this floor. <span className="kn mt-1 block"><strong>ಪ್ಯಾಕ್.</strong> ಹಿಟ್ಟನ್ನು ಈ ನೆಲದಲ್ಲೇ ತೂಕ ಮಾಡಿ ಮುಚ್ಚಲಾಗುತ್ತದೆ.</span></li>
          </ol>
        </aside>
      </div>
      <div className="wrap mt-8 grid grid-cols-2 gap-2 md:mt-16 md:grid-cols-2 md:gap-5">
        {promises.map((item) => (
          <article key={item.title} className="panel p-3 md:p-6">
            <h2 className="display text-[1.2rem] md:text-3xl">{item.title}</h2>
            <p className="kn mt-1 text-xs md:text-xl">{item.titleKn}</p>
            <p className="mt-3 hidden text-ink/70 md:block">{item.copy}</p>
            <p className="kn mt-2 hidden text-ink/70 md:block">{item.copyKn}</p>
          </article>
        ))}
      </div>
      <div className="wrap mt-6 rounded-[1.05rem] bg-ink px-3.5 py-4 text-cream md:mt-16 md:rounded-[1.2rem] md:px-10 md:py-10">
        <h2 className="display text-[1.55rem] md:text-5xl">Ask the mill directly.</h2>
        <p className="kn mt-2 text-xl md:text-2xl">ಗಿರಣಿಯನ್ನು ನೇರವಾಗಿ ಕೇಳಿ.</p>
        <p className="mt-3 hidden max-w-lg text-cream/80 md:block">Orders, wholesale, or a question about which flour belongs in the dough.</p>
        <p className="kn mt-2 hidden max-w-lg text-cream/80 md:block">ಆರ್ಡರ್, ಸಗಟು, ಅಥವಾ ಹಿಟ್ಟಿಗೆ ಯಾವ ಹಿಟ್ಟು ಸರಿ ಎಂಬ ಪ್ರಶ್ನೆ.</p>
        <Link to="/contact" className="btn btn-brass mt-5 w-full md:mt-6 md:w-auto"><Bi en="Contact the desk" kn="ಕಚೇರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ" /></Link>
      </div>
    </div>
  )
}
