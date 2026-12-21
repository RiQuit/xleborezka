import { LocalArt } from '../components/LocalArt'
import { Reveal } from '../components/Reveal'
import { SplitTitle } from '../components/SplitTitle'

export function About() {
  return <section id="about" className="section about-section"><div className="wrap">
    <Reveal className="about-panel"><LocalArt/><div>
      <div className="section-kicker"><span>07</span> Наша история</div>
      <SplitTitle>О нас</SplitTitle>
      <p>«Хлеборезка» выросла из любви к свежему хлебу и хорошему кофе. Мы хотели создать в Михайловске место, где знают гостей по имени, а утро начинается с аромата выпечки.</p>
      <p>Вдохновляемся ставропольскими холмами, местными продуктами и простыми радостями каждого дня.</p>
    </div></Reveal>
  </div></section>
}

