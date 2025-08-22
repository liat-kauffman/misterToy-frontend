import { useEffect } from "react";

export function AppFooter() {

    useEffect(() => {
        console.log('AppFooter mounted');
        return () => {
            console.log('AppFooter unmounted');
        }
    }, [])

    return (
        <footer className="app-footer">
            <h1>Footer</h1>
        </footer>
    )
}