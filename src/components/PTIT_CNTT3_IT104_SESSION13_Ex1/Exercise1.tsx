import React, { Component } from 'react'

type InitialInfo = {
  name: string
}
export default class Exercise1 extends Component <{}, InitialInfo> {
  constructor(props:{}) {
    super(props)
    this.state = {
      name: "Ngô Xuân Hoàng"
    }
  }
  render() {
    return (
      <div>
        <h1>Exercise 1</h1>
        <p>Họ và tên: {this.state.name}</p>
      </div>
    )
  }
}
