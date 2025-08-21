import  { Component } from 'react'
import Event from './components/Event'
import Exercise1 from './components/PTIT_CNTT3_IT104_SESSION13_Ex1/Exercise1'
import Exercise2 from './components/PTIT_CNTT3_IT104_SESSION13_Ex2/Exercise2'
import Exercise3 from './components/PTIT_CNTT3_IT104_SESSION13_Ex3/Exercise3'
import Exercise4Parent from './components/PTIT_CNTT3_IT104_SESSION13_Ex4/Exercise4Parent'
import Parent_Comp from './components/PTIT_CNTT3_IT104_SESSION13_Ex5/Parent_Comp'
import Parent_CompEx6 from './components/PTIT_CNTT3_IT104_SESSION13_Ex6/Parent_CompEx6'
import Ex7 from './components/PTIT_CNTT3_IT104_SESSION13_Ex7/Ex7'
import Todolist from './components/PTIT_CNTT3_IT104_SESSION13_Ex8/Todolist'
import UpdateState from './components/PTIT_CNTT3_IT104_SESSION13_Ex9/UpdateState'
import Input from './components/PTIT_CNTT3_IT104_SESSION13_Ex10/Input'
/* 
  1. props : properties : dùng để truyền dữ liệu từ component cha sang con
  2. state : dùng để quản lý trạng thái dữ liệu 
  3. event
*/
export default class App extends Component {
  render() {
    return (
      <div>
        <Event></Event>
        <hr />
        <Exercise1></Exercise1>
        <hr />
        <Exercise2></Exercise2>
        <hr />
        <Exercise3></Exercise3>
        <hr />
        <Exercise4Parent></Exercise4Parent>
        <hr />
        <Parent_Comp></Parent_Comp>
        <hr />
        <Parent_CompEx6></Parent_CompEx6>
        <Ex7></Ex7>
        <hr />
        <Todolist></Todolist>
        <hr />
        <UpdateState></UpdateState>
        <hr />
        <Input></Input>
      </div>
    )
  }
}