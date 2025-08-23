import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { loadToys, removeToyOptimistic, saveToy } from '../store/toy.actions.js'
// import { toyService } from '../services/toy.service.js'
import { showErrorMsg, showSuccessMsg } from '../services/event-bus.service.js'
import { ToyPreview } from './ToyPreview.jsx' 

import { useNavigate } from 'react-router-dom'


export function ToyList() {
    const navigate = useNavigate()
    const toys = useSelector(storeState => storeState.toyModule.toys)

    useEffect(() => {
        loadToys().catch(() => showErrorMsg('Cannot load toys'))
    }, [])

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
                            <button onClick={() => handleRemoveToy(toy._id)}>remove</button>
                        </div>
                    </li>
                )}
            </ul>
        </section>
    )
}
