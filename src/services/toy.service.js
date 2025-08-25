import { storageService } from './async-storage.service.js'

const STORAGE_KEY = 'toys'

export const toyService = {
    query,
    save,
    saveAll,
    getRandomToy,
}

// Load toys with filters
function query(filterBy = {}) {
    return storageService.query(STORAGE_KEY)
        .then(toys => {
            let filteredToys = toys

            // Text search
            if (filterBy.txt) {
                const regExp = new RegExp(filterBy.txt, 'i')
                filteredToys = filteredToys.filter(toy => regExp.test(toy.name))
            }

            // In stock filter
            if (filterBy.inStock !== undefined) {
                filteredToys = filteredToys.filter(toy => toy.inStock === filterBy.inStock)
            }

            // Labels filter
            if (filterBy.labels?.length) {
                filteredToys = filteredToys.filter(toy => 
                    toy.labels.some(label => filterBy.labels.includes(label))
                )
            }

            // Sorting
            if (filterBy.sortBy) {
                if (filterBy.sortBy === 'name') filteredToys.sort((a, b) => a.name.localeCompare(b.name))
                if (filterBy.sortBy === 'price') filteredToys.sort((a, b) => a.price - b.price)
                if (filterBy.sortBy === 'created') filteredToys.sort((a, b) => b.createdAt - a.createdAt)
            }

            return filteredToys
        })
}

// Save or update a single toy
function save(toy) {
    return storageService.post(STORAGE_KEY, toy)
}

// Replace all toys (for optimistic remove)
function saveAll(toys) {
    return storageService.post(STORAGE_KEY, toys)
}

// Example random toy generator
function getRandomToy() {
    const labels = ['On wheels','Box game','Art','Baby','Doll','Puzzle','Outdoor','Battery Powered']
    return {
        _id: Date.now() + '',
        name: 'Toy ' + Math.floor(Math.random() * 100),
        price: Math.floor(Math.random() * 100),
        inStock: Math.random() > 0.5,
        labels: [labels[Math.floor(Math.random() * labels.length)]],
        createdAt: Date.now()
    }
}
// Default filter
toyService.getDefaultFilter = function() {
    return {
        txt: '',
        inStock: undefined,
        labels: [],
        sortBy: ''
    }
} 