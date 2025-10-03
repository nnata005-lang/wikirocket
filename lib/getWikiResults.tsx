import React from 'react'

export default async function getWikiResults(searchTerm:string) {//definisana asinhrona funkcija ciji je parametar tipa string
    const searchParams = new URLSearchParams({
        action: 'query',
        generator: 'search',
        gsrsearch: searchTerm,
        gsrlimit: '20',
        prop: 'pageimages|extracts',
        exchars: '100',
        exintro: 'true',
        explaintext: 'true',
        exlimit: 'max',
        format: 'json',
        origin: '*',
    })//inicijalizacija objekta tipa URLSearchParams koji se inace koristi u pretrazvanju MediaWiki API

    const response = await fetch('https://en.wikipedia.org/w/api.php?' + searchParams)
    //ova funkcija je sama po sebi asinhrona i fetch se koristi kako bi potrazio HTTP zahteve od browsera, i odgovor moze postojati ali i ne mora


    return response.json()//funkcija odgovor i formatira ga kao json ekstraktujuci odgovarajuce podatke
}
