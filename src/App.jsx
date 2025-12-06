import './App.css'
import Navbar from './components/Navbar.jsx'
import Card from './components/Card.jsx'
import TabButton from './components/TabButton.jsx'
import { CAR_BRANDS }from './data.js'
import { CARS } from './data.js'
import { useState } from 'react'
import carrosImg from './assets/carro2.png'

function App() {
  const [selectedCar, setSelectedCar] = useState();

  function handleSelect(selectedButton) {
    console.log(selectedButton)
    setSelectedCar(selectedButton)
    console.log(selectedCar)
  }

  let tabContent = <p>Por favor selecione um carro.</p>

  if(selectedCar) {
    tabContent = (
      <div id="tab-content" className="bg-red-800 flex flex-col justify-center items-center">
        <h1 className="text-2xl">{CARS[selectedCar].title}</h1>
        <p className="text-justify px-2 py-5">{CARS[selectedCar].description}</p>
        <img src={CARS[selectedCar].image} alt={CARS[selectedCar].title} className="md:max-w-150 text-center" />
      </div>
    )
  }

  return (
    <>
      <Navbar />

      <main className="">

        <img src={carrosImg} alt="" className="mt-20"/>

        <h2 className="text-7xl px-10 py-10 text-black font-mono">Car website</h2>

        <p className="text-black mb-10 text-3xl">I heard this is the best car website from the whole west.</p>

        <section id="car-brands" className="bg-red-800">
          <ul>
            {/* {CAR_BRANDS.map((carBrand) => (<Card  title={carBrand.title} image={carBrand.image} description={carBrand.description} />))} */}
            {CAR_BRANDS.map((carBrand) => (<Card  {...carBrand} key={carBrand.title} />))}
          </ul>
        </section>

        <section id="examples" className="text-3xl">
          <h2>Examples</h2>
          <menu className="text-2xl">
            <TabButton isSelected={selectedCar === 'beetle'} onSelect={() => handleSelect('beetle')}>VW Beetle</TabButton>
            <TabButton isSelected={selectedCar === 'punto'} onSelect={() => handleSelect('punto')}>Fiat Punto</TabButton>
            <TabButton isSelected={selectedCar === 'corolla'} onSelect={() => handleSelect('corolla')}>Toyota Corolla (E140)</TabButton>
          </menu>
        </section>
        {tabContent}
      </main>

    </>
  )
}

export default App
