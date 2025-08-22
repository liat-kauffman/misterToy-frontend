import { useEffect } from "react";

export function AppHeader() {

    useEffect(() => {
        console.log('AppHeader mounted');
        return () => {
            console.log('AppHeader unmounted');
        }
    }, [])

    return (
        <header className="app-header">
            <h1>Mister Toy</h1>
            <nav>
                <a href="/">Home</a>
                <a href="/toy">Toys</a>
                <a href="/about">About Us</a>
            </nav>
        </header>
    )
}