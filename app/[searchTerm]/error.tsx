'use client'; // Error komponente moraju biti klijent komponente

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
    error,
    reset,
}: {
    error: Error;
    reset: () => void;
}) {
    useEffect(() => {
        // loguje gresku u sistem
        console.error(error);
    }, [error]);

    return (
        <main className="bg-slate-200 mx-auto max-w-lg py-1 px-4 min-h-screen">
            <h2 className="my-4 text-2xl font-bold">Something went wrong!</h2>
            <button className="mb-4 p-4 bg-red-500 text-white rounded-xl"
                onClick={
                    // pokusava da ponovo renderuje stranicu
                    () => reset()
                }
            >
                Try again
            </button>
            <p className="text-xl">
                Or go back to <Link href="/" className="underline">Home 🏠</Link>
            </p>
        </main>
    );
}