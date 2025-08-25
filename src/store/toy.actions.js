import { toyService } from "../services/toy.service.js"
import { store } from "./store.js"
import {
    SET_TOYS,
    REMOVE_TOY,
    SAVE_TOY,
    SET_FILTER_BY,
    SET_IS_LOADING,
    TOY_UNDO,
    
} from "./toy.reducer.js"
import { showSuccessMsg } from "../services/event-bus.service.js"


export async function loadToys() {
    const { filterBy } = store.getState().toyModule
    store.dispatch({ type: SET_IS_LOADING, isLoading: true })
    try {
        const toys = await toyService.query(filterBy)
        store.dispatch({ type: SET_TOYS, toys })
    } catch (err) {
        console.error('Cannot load toys', err)
        showErrorMsg('Cannot load toys!')
    } finally {
        store.dispatch({ type: SET_IS_LOADING, isLoading: false })
    }
}


export function removeToyOptimistic(toyId) {
    const currentToys = store.getState().toyModule.toys
    const updatedToys = currentToys.filter(toy => toy._id !== toyId)

    store.dispatch({ type: REMOVE_TOY, toyId })

    return toyService.saveAll(updatedToys)
        .then(() => {
            showSuccessMsg('Removed toy!')
        })
        .catch(err => {
            store.dispatch({ type: TOY_UNDO }) 
            console.log('Cannot remove toy', err)
            throw err
        })
}



export function saveToy(toy) {
    return toyService.save(toy)
        .then(savedToy => {
            store.dispatch({ type: SAVE_TOY, toy: savedToy })
            return savedToy
        })
}



export function setFilterBy(filterBy) {
    store.dispatch({ type: SET_FILTER_BY, filterBy })
    return loadToys() // reload toys with new filter
}

