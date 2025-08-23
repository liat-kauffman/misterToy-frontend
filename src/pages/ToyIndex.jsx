import { useSelector } from 'react-redux'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ToyFilter } from '../cmps/ToyFilter.jsx'
import { ToyList } from '../cmps/ToyList.jsx'
import { toyService } from '../services/toy.service.js'
import { showErrorMsg, showSuccessMsg } from '../services/event-bus.service.js'
import { loadToys, removeToyOptimistic, saveToy, setFilterBy } from '../store/toy.actions.js'

export function ToyIndex() {
    const toys = useSelector(storeState => storeState.toyModule.toys)
    const filterBy = useSelector(storeState => storeState.toyModule.filterBy)
    const isLoading = useSelector(storeState => storeState.toyModule.isLoading)

    // Load toys on mount or when filter changes
    useEffect(() => {
        loadToys().catch(() => showErrorMsg('Cannot load toys!'))
    }, [filterBy])

    function onSetFilter(newFilter) {
        setFilterBy(newFilter)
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
                <Link to="/toy/edit">Add toy</Link>
                <ToyFilter filterBy={filterBy} onSetFilter={onSetFilter} />

              <ToyList/>
            </main>
        </div>
    )
}

