import getWikiResults from "@/lib/getWikiResults"//uvozenje nase funkciej
import Item from "./components/Item"//uvozenje nase komponente

type Props = {//definisanje tipa
    params: {
        searchTerm: string//definisanje njegovih parametara
    }
}

export async function generateMetadata({ params: { searchTerm } }: Props) {//definisanje asinhrone funkcije kojoj je potreban parametar tipa Props i generise podatke za meta tagove
    const wikiData: Promise<SearchResult> = getWikiResults(searchTerm)//definisanje konstante tipa Promise koja se na kraju postavlja kao tip SearchResult i ona trazi rezultate po nasoj funkciji
    const data = await wikiData//kupi rezultate koji mogu a ne moraju da postoje
    const displayTerm = searchTerm.replaceAll('%20', ' ')//postavlja ih u citljivo stanje

    if (!data?.query?.pages) {//ako rezultati ne postoje
        return {
            title: `${displayTerm} Not Found`//vraca ovakav naziv stranice
        }
    }

    return {
        title: displayTerm,//stavlja podatak koji je ukucan kao naziv stranice
        description: `Search results for ${displayTerm}`//i postavljja ovakav opis
    }
}

export default async function SearchResults({ params: { searchTerm } }: Props) {
    const wikiData: Promise<SearchResult> = getWikiResults(searchTerm)
    const data = await wikiData
    const results: Result[] | undefined = data?.query?.pages//promenljiva je ili niz rezultata ili nedefinisana

    const content = (
        <main className="bg-slate-200 mx-auto max-w-lg py-1 min-h-screen">
            {results
                ? Object.values(results).map(result => {
                    return <Item key={result.pageid} result={result} />
                })
                : <h2 className="p-2 text-xl">{`${searchTerm} Not Found`}</h2>
            }{/*ako rezultati postoje oni se vracaju kao niy i kroz njih se prolazi jedan po jedan i vraca ih kao Item-e, u slucaju da ne postoje vraca odgovaraju;u poruku */}
        </main>
    )

    return content
}