import { storageService } from './async-storage.service.js'
import { utilService ,makeId ,saveToStorage, loadFromStorage} from './util.service.js'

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



const toy_KEY = 'toyDB'
let gtoys = utilService.loadFromStorage(toy_KEY) || []  

export const toyService = {
    query,
    get,
    add,
    remove,
    save,
    getEmptyToy,
    getDefaultFilter,
    getLabels,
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
    } else {
        return storageService.post(toy_KEY, toy)
    }
}

function getEmptyToy(name = '', price = 0) {
    return { name, price, labels: [], inStock: true }
}

function getDefaultFilter() {
    return { txt: '' }
}

function getLabels() {
    return ['On wheels', 'Box game', 'Art', 'Baby', 'Doll', 'Puzzle', 'Outdoor', 'Battery Powered']
}

function _createtoys() {
   let toys = loadFromStorage(toy_KEY)
    if (!toys || !toys.length) {
    saveToStorage(toy_KEY, gtoys)
    }
    return toys
}



function add(toy) {
    toy.id = makeId()
    gtoys.unshift(toy)
    saveToStorage('toyDB', gtoys)
    return Promise.resolve(toy)
}
