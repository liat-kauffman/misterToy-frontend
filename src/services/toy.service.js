import { storageService } from './async-storage.service.js'
import { utilService ,makeId ,saveToStorage, loadFromStorage} from './util.service.js'

const toy_KEY = 'toyDB'
let gtoys = utilService.loadFromStorage(toy_KEY) || []  

const labels = ['On wheels', 'Box game', 'Art', 'Baby', 'Doll', 'Puzzle',

'Outdoor', 'Battery Powered']

const demoToys = [
    {
        _id: 't101',
        name: 'Talking Doll',
        imgUrl: 'hardcoded-url-for-now',
        price: 123,
        labels: ['Doll', 'Battery Powered', 'Baby'],
        createdAt: Date.now(),
        inStock: true,
    }
]

_createtoys()




export const toyService = {
    query,
    get,
    remove,
    save,
    getEmptyToy,
    getDefaultFilter,
    getLabels,
    saveAll
}

function query(filterBy = {}) {
    return storageService.query(toy_KEY)
        .then(toys => {
            if (filterBy.txt) {
                const regExp = new RegExp(filterBy.txt, 'i')
                toys = toys.filter(toy => regExp.test(toy.name))
            }
            return toys
        })
}

function get(toyId) {
    return storageService.get(toy_KEY, toyId)
        .then(_setNextPrevToyId)
}

function remove(toyId) {
    return storageService.remove(toy_KEY, toyId)
}

function save(toy) {
    if (toy._id) {
        return storageService.put(toy_KEY, toy)
            .then(savedToy => {
                const idx = gtoys.findIndex(t => t._id === toy._id)
                if (idx !== -1) gtoys[idx] = savedToy
                utilService.saveToStorage(toy_KEY, gtoys)
                return savedToy
            })
    } else {
        toy._id = makeId()
        gtoys.unshift(toy)
        utilService.saveToStorage(toy_KEY, gtoys)
        return Promise.resolve(toy)
    }
}

function getDefaultFilter() {
    return { txt: '' }
}

function getLabels() {
    return ['On wheels', 'Box game', 'Art', 'Baby', 'Doll', 'Puzzle', 'Outdoor', 'Battery Powered']
}


function _createtoys() {
    let toys = utilService.loadFromStorage(toy_KEY)
    if (!toys || !toys.length) {
        gtoys = demoToys // demoToys should be defined somewhere
        utilService.saveToStorage(toy_KEY, gtoys)
    } else {
        gtoys = toys
    }
    return gtoys
}

function getEmptyToy() {
    return {
        name: '',
        price: 100,
        type: 'Funny',
        inStock: true,
        imgUrl: 'https://via.placeholder.com/150'
    }
}

function saveAll(toys) {
    gtoys = toys
    utilService.saveToStorage(toy_KEY, gtoys)
    return Promise.resolve(gtoys)
}
