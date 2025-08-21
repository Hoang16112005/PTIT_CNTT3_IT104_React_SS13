import {Component } from 'react'
import ChildrenComp from './ChildrenComp'


export default class Exercise4Parent extends Component {
  render() {
    return (
      <div>
        <h1>Exercise 4</h1>
       <ChildrenComp name = "Ngô Xuân Hoàng"></ChildrenComp>
      </div>
    )
  }
}
