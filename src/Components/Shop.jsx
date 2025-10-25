import React from 'react'
import { connect } from 'react-redux'
import laptopreducer from './Redux/Reducers/LaptopReducer'

function Shop() {
  return (
    <div>
      <h1>Mobile Shop</h1>
      <h4>Vivo T4r</h4>
      <p>Quantity : {state.nooflaptops}</p>
      <button>Buy</button>
    </div>
  )
}

const mapstatetoprops = (state) => {
  return{
    
  }
}


export default connect()(Shop)
