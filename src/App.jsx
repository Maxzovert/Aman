import Header from './components/Header'
import Hero from './components/Hero'
import WhatWeAre from './components/WhatWeAre'
import Offerings from './components/Offerings'
import SociisHouse from './components/SociisHouse'
import People from './components/People'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <Hero />
      <main>
        <WhatWeAre />
        <Offerings />
        <SociisHouse />
        <People />
      </main>
      <Footer />
    </>
  )
}

export default App

