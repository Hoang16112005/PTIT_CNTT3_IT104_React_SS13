import React, { Component } from 'react'

type InitialInfo = {
    id: number,
    name: string,
    birth: string,
    address: string
}
export default class Exercise2 extends Component <{}, InitialInfo>{
    constructor(props: {}){
        super(props);
        this.state = {
            id: 1,
            name: "Ngô Xuân Hoàng",
            birth: "16/11/2005",
            address: "Hà Nội"
        }
    }
  render() {
    return (
      <div>
        <h1>Exercise 2</h1>
        <h3>Thông tin cá nhân</h3>
        <p>ID: {this.state.id}</p>
        <p>Tên: {this.state.name}</p>
        <p>Ngày sinh: {this.state.birth}</p>
        <p>Địa chỉ: {this.state.address}</p>
      </div>
    )
  }
}
