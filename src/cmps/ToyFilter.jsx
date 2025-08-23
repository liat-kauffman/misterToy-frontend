import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { setFilterBy } from '../store/toy.actions.js'
import { utilService } from '../services/util.service.js'

export function ToyFilter() {
    const filterBy = useSelector(storeState => storeState.toyModule.filterBy)
    const [localFilter, setLocalFilter] = useState(filterBy)

    // Debounce for name
    useEffect(() => {
        const handler = setTimeout(() => {
            setFilterBy(localFilter)
        }, 400)
        return () => clearTimeout(handler)
    }, [localFilter])

    function handleChange(ev) {
        let { name, value, type } = ev.target
        if (type === 'select-multiple') {
            value = Array.from(ev.target.selectedOptions, opt => opt.value)
        } else if (name === 'inStock') {
            if (value === 'all') value = undefined
            else value = value === 'true'
        }
        setLocalFilter(prev => ({ ...prev, [name]: value }))
    }

    return (
        <section className="toy-filter">
            <input
                type="text"
                name="name"
                placeholder="Search by name..."
                value={localFilter.name}
                onChange={handleChange}
            />

            <select name="inStock" value={localFilter.inStock ?? 'all'} onChange={handleChange}>
                <option value="all">All</option>
                <option value="true">In stock</option>
                <option value="false">Out of stock</option>
            </select>

            <select
                name="labels"
                multiple
                value={localFilter.labels}
                onChange={handleChange}
            >
                <option value="On wheels">On wheels</option>
                <option value="Box game">Box game</option>
                <option value="Art">Art</option>
                <option value="Baby">Baby</option>
                <option value="Doll">Doll</option>
                <option value="Puzzle">Puzzle</option>
                <option value="Outdoor">Outdoor</option>
            </select>

            <select name="sortBy" value={localFilter.sortBy} onChange={handleChange}>
                <option value="">No sorting</option>
                <option value="name">By Name</option>
                <option value="price">By Price</option>
                <option value="created">By Created</option>
            </select>
        </section>
    )
}
