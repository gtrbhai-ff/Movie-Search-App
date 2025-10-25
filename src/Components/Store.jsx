import { createStore } from 'react-redux'
import laptopreducer from './Redux/Reducers/LaptopReducer'

const store = createStore(laptopreducer)

export default store