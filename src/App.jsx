import React, { useState } from 'react'

const App = () => {
  const [button1, setbutton1] = useState(null)
  // ... same for button2..button9
  const [button2, setbutton2] = useState(null)
  const [button3, setbutton3] = useState(null)
  const [button4, setbutton4] = useState(null)
  const [button5, setbutton5] = useState(null)
  const [button6, setbutton6] = useState(null)
  const [button7, setbutton7] = useState(null)
  const [button8, setbutton8] = useState(null)
  const [button9, setbutton9] = useState(null)

  const [sign , setSign] = useState('X')

  const isWinner = (b1,b2,b3,b4,b5,b6,b7,b8,b9) => {
    if(b1 && b1 === b2 && b2 === b3) return true
    if(b4 && b4 === b5 && b5 === b6) return true
    if(b7 && b7 === b8 && b8 === b9) return true
    if(b1 && b1 === b4 && b4 === b7) return true
    if(b2 && b2 === b5 && b5 === b8) return true
    if(b3 && b3 === b6 && b6 === b9) return true
    if(b1 && b1 === b5 && b5 === b9) return true
    if(b3 && b3 === b5 && b5 === b7) return true
    return false
  }

  const handleClick1 = () => {
    if (button1) return // prevent overwrite
    const player = sign
    // build the "next board" snapshot and check winner using it
    const won = isWinner(player, button2, button3, button4, button5, button6, button7, button8, button9)
    setbutton1(player)
    if (won) {
      alert(`${player} is the winner`)
    } else {
      setSign(sign === 'X' ? 'O' : 'X')
    }
  }
  const handleClick2 = () => {
    if (button2) return // prevent overwrite
    const player = sign
    // build the "next board" snapshot and check winner using it
    const won = isWinner(button1, player, button3, button4, button5, button6, button7, button8, button9)
    setbutton2(player)
    if (won) {
      alert(`${player} is the winner`)
    } else {
      setSign(sign === 'X' ? 'O' : 'X')
    }
  }
  const handleClick3 = () => {
    if (button3) return // prevent overwrite
    const player = sign
    // build the "next board" snapshot and check winner using it
    const won = isWinner(button1, button2, player, button4, button5, button6, button7, button8, button9)
    setbutton3(player)
    if (won) {
      alert(`${player} is the winner`)
    } else {
      setSign(sign === 'X' ? 'O' : 'X')
    }
  }
  const handleClick4 = () => {
    if (button4) return // prevent overwrite
    const player = sign
    // build the "next board" snapshot and check winner using it
    const won = isWinner(button1, button2, button3, player, button5, button6, button7, button8, button9)
    setbutton4(player)
    if (won) {
      alert(`${player} is the winner`)
    } else {
      setSign(sign === 'X' ? 'O' : 'X')
    }
  }
  const handleClick5 = () => {
    if (button5) return // prevent overwrite
    const player = sign
    // build the "next board" snapshot and check winner using it
    const won = isWinner(button1, button2, button3, button4, player, button6, button7, button8, button9)
    setbutton5(player)
    if (won) {
      alert(`${player} is the winner`)
    } else {
      setSign(sign === 'X' ? 'O' : 'X')
    }
  }
  const handleClick6 = () => {
    if (button6) return // prevent overwrite
    const player = sign
    // build the "next board" snapshot and check winner using it
    const won = isWinner(button1, button2, button3, button4, button5, player, button7, button8, button9)
    setbutton6(player)
    if (won) {
      alert(`${player} is the winner`)
    } else {
      setSign(sign === 'X' ? 'O' : 'X')
    }
  }
  const handleClick7 = () => {
    if (button7) return // prevent overwrite
    const player = sign
    // build the "next board" snapshot and check winner using it
    const won = isWinner(button1, button2, button3, button4, button5, button6, player, button8, button9)
    setbutton7(player)
    if (won) {
      alert(`${player} is the winner`)
    } else {
      setSign(sign === 'X' ? 'O' : 'X')
    }
  }
  const handleClick8 = () => {
    if (button8) return // prevent overwrite
    const player = sign
    // build the "next board" snapshot and check winner using it
    const won = isWinner(button1, button2, button3, button4, button5, button6, button7, player, button9)
    setbutton8(player)
    if (won) {
      alert(`${player} is the winner`)
    } else {
      setSign(sign === 'X' ? 'O' : 'X')
    }
  }
  const handleClick9 = () => {
    if (button9) return // prevent overwrite
    const player = sign
    // build the "next board" snapshot and check winner using it
    const won = isWinner(button1, button2, button3, button4, button5, button6, button7, button8, player)
    setbutton9(player)
    if (won) {
      alert(`${player} is the winner`)
    } else {
      setSign(sign === 'X' ? 'O' : 'X')
    }
  }
return (
   <>
   <h1>Tic-Tac-Toe</h1>
   <div id='board'>
   <div>
    <button onClick={handleClick1}>{button1}</button>
   
    <button onClick={handleClick2}>{button2}</button>
    <button onClick={handleClick3}>{button3}</button>
   </div>

   <div>
   <button onClick={handleClick4}>{button4}</button>
    <button onClick={handleClick5}>{button5}</button>
   <button onClick={handleClick6}>{button6}</button>
   </div>

   <div>
    <button onClick={handleClick7}>{button7}</button>
    <button onClick={handleClick8}>{button8}</button>
   <button onClick={handleClick9}>{button9}</button>
   </div>

   </div>
   <button onClick={()=>{
    setbutton1(null)
    setbutton2(null)
    setbutton3(null)
    setbutton4(null)
    setbutton5(null)
    setbutton6(null)
    setbutton7(null)
    setbutton8(null)
    setbutton9(null)
   }}
   >Restart</button>
   </>
  )
}
export default App

  

