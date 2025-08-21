import { Component } from 'react'
type PropsType = {
    name: string
}

export default class Exercise4child extends Component <PropsType>{
  render() {
     const {name} = this.props;
    return (
      <div>
        <p>Họ và tên bên component con: {name}</p>
      </div>
    )
  }
}
