
import { toyService } from '../services/toy.service.js' 

//* Cars
export const SET_CARS = 'SET_CARS'
export const REMOVE_CAR = 'REMOVE_CAR'
export const ADD_CAR = 'ADD_CAR'
export const UPDATE_CAR = 'UPDATE_CAR'
export const CAR_UNDO = 'CAR_UNDO'



const initialState = {
    toys: [],
    isToyShown: false,
    isLoading: false,
    filterBy: toyService.getDefaultFilter(),
    lastToys: []
}

export function toyReducer(state = initialState, action = {}) {
    switch (action.type) {
        
        case SET_TOYS:
            return { ...state, toys: action.toys }
        case REMOVE_TOY:
            const lastToys = [...state.toys]
            return {
                ...state,
                cars: state.toys.filter(toy => toy._id !== action.toyId),
                lastToys
            }
        case ADD_TOY:

            return {
                ...state,
                toys: [...state.toys, action.toy]
            }
        case UPDATE_TOY:
            return {
                ...state,
                toys: state.toys.map(toy => toy._id === action.toy._id ? action.toy : car)
            }
        case TOY_UNDO:
            return { ...state, toys: state.lastToys, lasttoys: [] } 
        
        case SET_IS_LOADING:
            return {
                ...state,
                isLoading: action.isLoading
            }
        case SET_FILTER:
            return {
                ...state,
                filterBy: { ...state.filterBy, ...action.filterBy }
            }
        case TOGGLE_IS_TOY_SHOWN:
            return {
                ...state,
                isToyShown: !state.isToyShown
            }

        default:
            return state
    }
}