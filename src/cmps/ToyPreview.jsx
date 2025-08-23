export function ToyPreview({ toy }) {
    return (
        <>
            <h3>{toy.name}</h3>
            <p>Price: ${toy.price}</p>
            <p>Type: {toy.type}</p>
            <p>{toy.inStock ? 'In Stock' : 'Out of Stock'}</p>
            <img src={null} alt={toy.vendor} />
        </>
    )
}
