import Link from "next/link"// uvoz komponente link iz biblioteke
import Search from "./Search"//uvoz komponente koja je kasnije napravljena i nalazi se u istom folderu


export default function Navbar() {
    return (
        <nav className="bg-slate-600 p-4 flex justify-between flex-col md:flex-row sticky top-0 drop-shadow-xl">
            {/*definisanje html komponente nav i stilizovanje Tailwind CSS klasama
            ‘bg-slate-600'Postavlja boju pozadine na nijansu sive.
            ’p-4’padding na 4,’felx’ koristi
            Flexbox, ‘justify-between’ prvi element na pocetku drugi na kraju, 
            ‘flex-col md:flex-row’ na manjim uredjajima se prikazuju u koloni,
            ‘sticky top-0’ navigacija se postavlja na vrh i drzi se tu i dok korisnik skroluje
            ‘drop-shadow-x1’ senka oko navigacije  */}
            <h1 className="text-3xl font-bold text-white grid place-content-center mb-2 md:mb-0">
            {/*veli;ina teksta na 3xl;postavljanje teksta na bold; boja teksta bela; 
            postaje grid element; sadrzaj grid kontejnera stavlja u centar; 
            margine na 2 a za manje uredjaje 0 */}
                <Link href="/">WikiRocket!</Link>
                {/*kada se klikne na naziv sajta vraća se na početnu stranu*/}
            </h1>
            <Search />{/*uvodjenje search komponente koju smo kasnije napravili */}
        </nav>
    )
}