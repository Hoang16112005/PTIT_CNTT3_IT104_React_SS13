import React, { Component } from 'react'

type Props = {
    id: string,
    title: string,
    content: string,
    author: string
}

export default class Child_Comp extends Component <Props>{
  render() {
    const {id, title, content, author} = this.props
    return (
      <div>
        <p>ID: {id}</p>
        <p>Title: {title}</p>
        <p>Content: {content}</p>
        <p>Author: {author}</p>
      </div>
    )
  }
}
