import "./Singlecard.css"

export default function Singlecards({card , handleChoice, flipped,disabled}){

    const handleclick = ()=> {
        if(!disabled){
            handleChoice(card)
        }
    }

    return (
        <div className='card'>
            <div className={ flipped ? "flipped" : ""}>
              <img className='front' src={card.src} alt="card front" />
              <img className='back' onClick={handleclick} src="images/cover.png" alt="card back" />
            </div>
        </div>
    )
}