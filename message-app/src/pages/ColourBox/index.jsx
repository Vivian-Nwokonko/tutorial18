// how to design a colour box . tutor explanation
import React, {useState} from 'react'
import "./flip.css"

export const ColourBox = () => {
    const[isFlipped, setIsFlipped] = useState(false);

    const handleFlip = () => {
        setIsFlipped(!isFlipped);
    }




  return (
    <div className='app'>
      <div className='container'>
        {/* the below line of code means if the card is isflipped, which is red colour, then flip it to the next colour else
        return it.. flipped is a css styling .card.flipped
         */}
        <div className= {`card ${isFlipped ? "flipped" : ""}  `}>
            <div className='card-face card-front'>RED</div>
            <div className='card-face card-back'>BLUE</div>
        </div>
      </div>
      <button onClick={handleFlip} className='flip-button'>Flip Cards</button>
    </div>
  )
}


