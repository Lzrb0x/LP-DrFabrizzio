import Criancas from './components/Criancas'
import Duvidas from './components/Duvidas'
import Header from './components/Header'
import Hero from './components/Hero'
import QuemSou from './components/QuemSou'
import Rodape from './components/Rodape'
import Sintomas from './components/Sintomas'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Sintomas />
        <Criancas />
        <QuemSou />
        <Duvidas />
      </main>
      <Rodape />
    </>
  )
}
