import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { loadToys, removeToyOptimistic } from '../store/toy.actions.js'
import { showErrorMsg, showSuccessMsg } from '../services/event-bus.service.js'
import { ToyPreview } from './ToyPreview.jsx'

export function ToyList() {
    const navigate = useNavigate()
    const toys = useSelector(storeState => storeState.toyModule.toys)
    const filterBy = useSelector(storeState => storeState.toyModule.filterBy)

    // Reload toys when filter changes
    useEffect(() => {
        loadToys().catch(() => showErrorMsg('Cannot load toys'))
    }, [filterBy]) // ✅ only when filter changes

    function handleRemoveToy(toyId) {
        removeToyOptimistic(toyId)
            .then(() => showSuccessMsg('Toy removed!'))
            .catch(() => showErrorMsg('Cannot remove toy'))
    }

    function handleEdit(toyId) {
        navigate(`/toy/edit/${toyId}`)
    }

    if (!toys.length) return <div>No toys to show</div>

    return (
        <section>
            <ul className="toy-list">
                {toys.map(toy =>
                    <li className="toy-preview" key={toy._id}>
                        <ToyPreview toy={toy} />
                        <div>
                            <button onClick={() => handleEdit(toy._id)}>Edit Toy</button>
                            <Link to={`/toy/${toy._id}`}>Details</Link>
                            <button onClick={() => handleRemoveToy(toy._id)}>Remove</button>
                        </div>
                    </li>
                )}
            </ul>
        </section>
    )
}
