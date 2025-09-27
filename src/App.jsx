import './App.css'
import { Header, HeroSection, LessonPlanSection, SiteFooter } from './components'
import NAV_LINKS from './data/NAV_LINKS'
import ResourceList from './components/ResourceList'
import QuestionPrompt from './components/QuestionPrompt'

function App() {
  return (
    <div className="app-shell bg-app text-app-primary min-h-screen flex flex-col">
      <Header links={NAV_LINKS} />
      <main className="flex-1">
        <HeroSection />
        <LessonPlanSection />
        <ResourceList />
        <QuestionPrompt />
      </main>
      <SiteFooter />
    </div>
  )
}

export default App
