import './globals.css' //uvodjenje globalno css radi koriscenja tailwind.css
import Navbar from './components/Navbar'//uvozimo komponentu koju smo prethodno napravili

export const metadata = {//konstanta meta tagova koja stoji kada je sajt u defoltnom stanju
  title: 'WikiRocket🚀',
  description: 'Welcome to WikiRocket',
}

export default function RootLayout({//defoltna funkcija izgleda stranica
  children,//Destructuring sintaksa, omogucava dinamicko ubacivanje sadrzaja u
}: {
  children: React.ReactNode//tip koji moze da predstavlja bilo koji JSX element
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />{/*uvodjenje nase Navbar komponente] */}
        {children}
        </body>

    </html>
  )//ternarni operator po kojem ako postoje stranice 
}
