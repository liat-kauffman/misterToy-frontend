import { useSelector } from 'react-redux'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'

import { ToyFilter } from '../cmps/ToyFilter.jsx'
import { ToyList } from '../cmps/ToyList.jsx'
import { toyService } from '../services/toy.service.js'
import { showSuccessMsg, showErrorMsg } from '../services/event-bus.service.js'
import { loadToys, removeToyOptimistic, saveToy, setFilterBy } from '../store/toy.actions.js'

export function ToyIndex() {
    const toys = useSelector(state => state.toyModule.toys)
    const filterBy = useSelector(state => state.toyModule.filterBy)
    const isLoading = useSelector(state => state.toyModule.isLoading)

    useEffect(() => {
        loadToys().catch(() => showErrorMsg('Cannot load toys!'))
    }, [])

    function onSetFilter(newFilter) {
        setFilterBy(newFilter).catch(() => showErrorMsg('Cannot load toys!'))
    }

    function onRemoveToy(toyId) {
        removeToyOptimistic(toyId).catch(() => showErrorMsg('Cannot remove toy'))
    }

    function onAddToy() {
        const toyToSave = toyService.getRandomToy()
        saveToy(toyToSave)
            .then(savedToy => showSuccessMsg(`Toy added (id: ${savedToy._id})`))
            .catch(() => showErrorMsg('Cannot add toy'))
    }

    function onEditToy(toy) {
        const price = +prompt('New price?')
        if (isNaN(price)) return
        const toyToSave = { ...toy, price }
        saveToy(toyToSave)
            .then(savedToy => showSuccessMsg(`Toy updated to $${savedToy.price}`))
            .catch(() => showErrorMsg('Cannot update toy'))
    }

    return (
        <div>
            <h3>Toys App</h3>
            <main>
                <Link to="/toy/edit">Add Toy</Link>
                <button onClick={onAddToy}>Add Random Toy</button>

                <ToyFilter filterBy={filterBy} onSetFilter={onSetFilter} />

             

                {toys && toys.length > 0 && (
                    <ToyList toys={toys} onRemoveToy={onRemoveToy} onEditToy={onEditToy} />
                )}
            </main>
        </div>
    )
}
