import React, { Component } from 'react'
type InitialInfo = { 
    id: number,
    name: string,
    age: number
}

export default class Exercise3 extends Component <{}, {data: InitialInfo[]}>{
    constructor(props: {}){
        super(props);
        this.state = { data: [
            {
                id: 1,
                name: "John",
                age: 30
            },
            {
                id: 2,
                name: "Marry",
                age: 25
            },
            {
                id: 3,
                name: "Age",
                age: 20
            },
            ]
        }
    }
  render() {
    return (
      <div>
        <h1>Exercise 3</h1>
        <table style = {{ borderCollapse: "collapse", width: "30%", textAlign: "center"}}>
            <thead>
                <tr>
                    <td style={{ border: "1px solid black" }}>ID</td>
                    <td style={{ border: "1px solid black" }}>Name</td>
                    <td style={{ border: "1px solid black" }}>Age</td>
                </tr>
            </thead>
            <tbody>
                {this.state.data.map(item=> (
                    <tr key = {item.id}>
                        <td style={{ border: "1px solid black" }}>{item.id}</td>
                        <td style={{ border: "1px solid black" }}>{item.name}</td>
                        <td style={{ border: "1px solid black" }}>{item.age}</td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    )
  }
}
