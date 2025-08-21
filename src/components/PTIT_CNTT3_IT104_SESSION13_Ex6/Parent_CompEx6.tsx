import React, { Component } from 'react'
import Child_Comp from './Child_Comp'

export default class Parent_CompEx6 extends Component {
  render() {
    return (
      <div>
        <h1>Exercise 6</h1>
        <h3>Danh sách bài viết</h3>
        <Child_Comp id = "1" title = "Tại sao nên học ReactJS" content = "Học ReactJS để đi làm" author = "David"></Child_Comp>
        <hr />
        <Child_Comp id = "2" title = "Props trong ReactJS" content = "Props giúp truyền dữ liệu từ component con xuống component cha" author = "Linda"></Child_Comp>
        <hr />
        <Child_Comp id = "3" title = "State trong ReactJS là gì?" content = "State giúp trữ trạng thái dữ liệu bên trong 1 component" author = "David"></Child_Comp>
        <hr />
      </div>
    )
  }
}
