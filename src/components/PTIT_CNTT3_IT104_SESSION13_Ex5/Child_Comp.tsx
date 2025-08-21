import  { Component } from 'react'
type PropsType = {
    id?: string;
    productName?: string;
    price?: string;
    quantity: number
}

export default class Child_Comp extends Component <PropsType> {
  render() {
    const { id, productName, price, quantity } = this.props;
    return (
      <div>
        <p>ID: {id}</p>
        <p>Product name: {productName}</p>
        <p>Price: {price} đ</p>
        <p>Quantity: {quantity}</p>
      </div>
    )
  }
}
