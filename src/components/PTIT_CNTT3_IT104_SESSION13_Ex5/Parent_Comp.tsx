import { Component } from 'react'
import Child_Comp from './Child_Comp'

export default class Parent_Comp extends Component {
  render() {
    return (
      <div>
        <h1>Exercise 5</h1>
        <Child_Comp id = "1" productName = "Bưởi ba roi" price = "12.000 đ" quantity = {3}></Child_Comp>
        
      </div>
    )
  }
}
