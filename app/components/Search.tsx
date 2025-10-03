'use client'//koristi se da se postavi kranica izmedju server i klijent komponenata

import { useState,FormEvent} from 'react'//uvoz hook-ova iz React-ove biblioteke
import { useRouter } from 'next/navigation'//za navigaciju izmedju stranica

import React from 'react'

export default function Search() {//definise Search kao funkcionalnu komponentu
    const [search,setSearch] = useState('')//inicijalizacija stanja, sa pocetnom vrednoscu ''(prazan string)
    const router = useRouter()//inicijalizacija router-a

    const handleSubmit = async(e:FormEvent<HTMLFormElement>)=>{
        e.preventDefault()//sprecava defoltno ponasanje forme
        setSearch('')
        router.push(`/${search}/`)//upucuje na novi URL
    }

  return (
    <form className="w-50 flex justify-center md:justify-between" onSubmit={handleSubmit}>
        <input 
            type="text" 
            value={search}
            onChange={(e)=> setSearch(e.target.value)}
            className="bg-white p-2 w-80 text-xl rounded-xl"
            placeholder='Search'
        />
        <button className="p-2 text-xl rounded-xl bg-slate-300 ml-2 font-bold">
            🚀
        </button>

    </form>
  )
  {/*definisanje forme, menjanje text polja kako korisnik kuca, i na submit preusmerava na funkciju handleSubmit */}
}
