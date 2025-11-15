export function Buttons (props) {
    const buttons = props.buttons.map(button => <button 
                                                    className = {`guess-button ${button.status}`} 
                                                    onClick = {props.handleButtonClick}
                                                    id = {button.id}
                                                    disabled = {props.gameResult !== "playing" ? true : false}
                                                >{button.letter}</button>)
    return (
        <div className = "buttons-container">
            {buttons}
        </div>
    )
}