import './App.css';
import { useEffect, useState } from 'react';
import Singlecards from './components/Singlecard';



  const cardImages = [
    { "src" : "/images/adidas.png" , matched : false},
    { "src" : "/images/amiri.png" , matched : false},
    { "src" : "/images/balenciaga.png" , matched : false},
    { "src" : "/images/newbalance.png" , matched : false},
    { "src" : "/images/nike.png" , matched : false},
    { "src" : "/images/puma.png" , matched : false},
    
  ]


function App() {

  const [ cards , setCards ] = useState([])
  const [ turns , setTurns ] = useState(0)
  const [ choiceOne , setChoiceOne ] = useState(null)
  const [ choiceTwo , seChoiceTwo] = useState(null)
  const [ disabled , setDisabled] = useState(false)

  const handleChoice = (card) =>{
    choiceOne ? seChoiceTwo(card) : setChoiceOne(card)
  }

  const shufflecards = () => {
    const shuffledcards = [...cardImages , ...cardImages]
    .sort(() => Math.random() - 0.5)
    .map((card) =>  ({...card , id : Math.random()}))

    setChoiceOne(null)
    seChoiceTwo(null)
    setCards(shuffledcards)
    setTurns(0)
  }


  useEffect(()=>{
    if(choiceOne && choiceTwo){
      setDisabled(true)
      if(choiceOne.src === choiceTwo.src){
        setCards(prevCard => {
          return prevCard.map( card => {
            if(card.src === choiceOne.src){
              return {...card , matched : true}
            }else {
              return card ;
            }
          })
        })
        resetTurn()
      }else{
        setTimeout(() => resetTurn() , 1000)
      }
    }
  },[choiceOne,choiceTwo])


  const resetTurn =()=>{
    setChoiceOne(null)
    seChoiceTwo(null)
    setTurns(prevTurn => prevTurn + 1)
    setDisabled(false)
  }

  useEffect(()=>{
    shufflecards()
  },[])

  return (
    <div className="App">
      <h1>Memory Game</h1>
      <button onClick={shufflecards}>New Game</button>

      <div className='card-grid'>
        {cards.map(card =>(
          <Singlecards
             key={card.id}
             card={card}  
             handleChoice={handleChoice}
             flipped={card === choiceOne || card === choiceTwo || card.matched}
             disabled={disabled}
          />
        ))}
      </div>
      <p>Turn : {turns}</p>
    </div>
  );
}

export default App;
