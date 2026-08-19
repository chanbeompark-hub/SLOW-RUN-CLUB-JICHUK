import { siteConfig } from './config/site'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ClubOrigin } from './components/ClubOrigin'
import { SlowJogging } from './components/SlowJogging'
import { RunningTogether } from './components/RunningTogether'
import { RouteJourney } from './components/RouteJourney'
import { FirstSession } from './components/FirstSession'
import { FloatingApply } from './components/FloatingApply'
import { Footer } from './components/Footer'
import './styles/site.css'

export default function App() {
  return (
    <>
      <Header config={siteConfig} />
      <main>
        <Hero config={siteConfig} />
        <ClubOrigin />
        <SlowJogging principles={siteConfig.principles} />
        <RunningTogether />
        <RouteJourney route={siteConfig.route} steps={siteConfig.steps} />
        <FirstSession config={siteConfig} />
      </main>
      <Footer config={siteConfig} />
      <FloatingApply url={siteConfig.applicationUrl} />
    </>
  )
}
