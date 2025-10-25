import React, { useEffect, useReducer } from 'react'

// types

const Fetch_ini = "Fetch_ini"
const Fetch_st = "Fetch_st"
const Fetch_err = "Fetch_err"

const intaialstate = {
    loading: true,
    data: null,
    error: null,
}

const datareducer = (state, action) => {
    switch (action.type) {
        case Fetch_ini:
            return { ...state, loading: true, error: null }
        case Fetch_st:
            return { ...state, loading: false, data : action.payload }
        case Fetch_err:
            return { ...state, loading: false, error: action.payload }

        // default:
        //     break;
    }
}

function Use_reducer() {

    const [state, dispatch] = useReducer(datareducer, intaialstate);

    const datahandler = async () => {
        dispatch({type : Fetch_ini})
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const setdata = await response.json()
        dispatch({type : Fetch_st, payload : setdata})
    }

    useEffect(()=>{
        datahandler();
    },[])

    return (
        <div>
            {state.loading ? <p>Loading...</p> : <></>}
            {state.data && <div>
                {state.data.map((item)=>{
                return(
                    <div>
                        <p>{item.name}</p>
                    </div>
                )
            })}
                </div>}
        </div>
    )
}

export default Use_reducer
