import Image from 'next/image'//imprtovano zbog optimizacije i prikaza slika na sajtu
import { Inter } from 'next/font/google'//importovanje fonta iz googlovih 

const inter = Inter({ subsets: ['latin'] })//inicijalizacija fonta

export default function Home() {//defoltna funkcija komponenata po;etne stranice
  
  return (
    //JSX
    <>
   <main className={inter.className}>

      </main>
      </>
  )
}
