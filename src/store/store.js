import { combineReducers, compose, legacy_createStore as createStore } from "redux"
import { toyReducer as ToyReducer} from "./toy.reducer.js"




const rootReducer = combineReducers({
    toyModule: ToyReducer,
})

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose
export const store = createStore(rootReducer, composeEnhancers())

window.gStore = store