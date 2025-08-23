
//* TOYS
export const SAVE_TOY = 'SAVE_TOY'
export const SET_TOYS = 'SET_TOYS'
export const REMOVE_TOY = 'REMOVE_TOY'
export const ADD_TOY = 'ADD_TOY'
export const UPDATE_TOY = 'UPDATE_TOY'
export const TOY_UNDO = 'TOY_UNDO'
export const SET_IS_LOADING = 'SET_IS_LOADING'
export const SET_FILTER = 'SET_FILTER'
export const TOGGLE_IS_TOY_SHOWN = 'TOGGLE_IS_TOY_SHOWN'
export const SET_TOY = 'SET_TOY'




const initialState = {
    toys: [],
    filterBy: {
        name: '',           
        inStock: undefined, 
        labels: [],       
        sortBy: ''         
    },
    isLoading: false
}


export function toyReducer(state = initialState, action = {}) {
    switch (action.type) {
        
        case SET_TOYS:
            return { ...state, toys: action.toys }
        case SET_TOY:
            return { ...state, toy: action.toy }
        case REMOVE_TOY:
            const lastToys = [...state.toys]
            return {
                ...state,
                toys: state.toys.filter(toy => toy._id !== action.toyId),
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
                toys: state.toys.map(toy => toy._id === action.toy._id ? action.toy : toy)
            }
        case SAVE_TOY:
            const isEdit = state.toys.some(t => t._id === action.toy._id)
            return {
                ...state,
                toys: isEdit
                    ? state.toys.map(t => t._id === action.toy._id ? action.toy : t)
                    : [...state.toys, action.toy]
            }
        case TOY_UNDO:
            return { ...state, toys: state.lastToys, lastToys: [] } 
        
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