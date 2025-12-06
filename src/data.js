import volkswagenImg from './assets/volkswagen.png'
import fiatImg from './assets/fiat.png'
import toyotaImg from './assets/toyota.png'
import beetleImg from './assets/beetle.jpg'
import puntoImg from './assets/punto.jpg'
import corollaImg from './assets/corolla.jpg'

export const CAR_BRANDS = [
    {
        image: volkswagenImg,
        title: "Volkswagen",
        description: "Volkswagen (VW; is a German automobile manufacturer based in Wolfsburg, Lower Saxony, Germany. Established in 1937 by the German Labour Front, it was revitalized into the global brand it is today after World War II by British Army officer Ivan Hirst."
    },
    {
        image: fiatImg,
        title: "Fiat",
        description: "Fiat Automobiles is the largest automobile manufacturer in Italy. During its more than century-long history, it remained the largest automobile manufacturer in Europe and the third in the world after General Motors and Ford for over 20 years, until the car industry crisis in the late 1980s."
    },
    {
        image: toyotaImg,
        title: "Toyota",
        description: "Toyota Motor Corporation is a Japanese multinational automotive manufacturer headquartered in Toyota City, Aichi, Japan. It was founded by Kiichiro Toyoda and incorporated on August 28, 1937. Toyota is the largest automobile manufacturer in the world, producing about 10 million vehicles per year."
    }
]

export const CARS = {
    beetle: {
        title: "Volkwsagen Beetle",
        description: "The Volkswagen Beetle, officially the Volkswagen Type 1,[a] is a small family car produced by the German company Volkswagen from 1938 to 2003.[b] A global cultural icon known for its bug-like design, the Beetle is widely regarded as one of the most influential cars of the 20th century. Its production period of 65 years is the longest for any single generation of automobile,[c] and its total production of 21.5 million units makes it the most produced car of a single platform in history and the second-highest of all nameplates manufactured in the 20th century.",
        image: beetleImg
    },
    punto: {
        title: "Fiat Punto",
        description: "The Fiat Punto is a supermini car (B-segment) produced by the Italian manufacturer Fiat from 1993 to 2018,[1] spanning over three generations. The third generation of the car was marketed between 2005 and 2009 as the Grande Punto, and between 2009 and 2012 as the Punto Evo, until the single-word Punto name was reintroduced. As of May 2013, nearly nine million units had been sold globally.",
        image: puntoImg
    },
    corolla: {
        title: "Toyota Corolla (E140)",
        description: "The Toyota Corolla (E140/E150) is the tenth generation of cars marketed by Toyota under the Corolla nameplate. The Toyota Auris replaced the Corolla hatchback in Japan and Europe, but remained badged as a 'Corolla' in Australia and New Zealand.",
        image: corollaImg
    }
}