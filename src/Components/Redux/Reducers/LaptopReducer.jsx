import { Buy_Laptop } from "../Actions/ActionTypes";

const initialstate = {
    nooflaptops : 100
}

const laptopreducer = (state = initialstate, action) => {
    switch (action.type) {
        case Buy_Laptop:
            return {nooflaptops : state.nooflaptops - 1}
    
        default:
            return state;
    }
}

export default laptopreducer