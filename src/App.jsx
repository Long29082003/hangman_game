import { useState } from "react";
import { GameDisplay } from "./components/GameDisplay.jsx";
import { Buttons } from "./components/Buttons.jsx";
import { setInitialGameStage } from "./Functions.jsx";

export function App (props) {
    const [gameStage, setGameStage] = useState(() => setInitialGameStage(props.wordList));

    let gameResult;
    
    //? Derived gameResult from gameStage
    if (gameStage.chanceLeft <= 0) gameResult = "lose";
    else if (gameStage.answer.join("") === gameStage.userAnswer.join("")) gameResult = "win";
    else gameResult = "playing";

    const handleButtonClick = (event) => {
        event.currentTarget.disabled = true;
        const data = event.currentTarget.innerText;
        const id = event.currentTarget.id;
        setGameStage(prev => {
            const copyFromPrev = JSON.parse(JSON.stringify(prev));
            let isRightAnswer = false;
            copyFromPrev.userAnswer = prev.userAnswer.map((letter, index) => {
                if (prev.answer[index] === data) {
                    isRightAnswer = true;
                    return prev.answer[index];
                } else {
                    return letter;
                }
            });
            copyFromPrev.buttons.forEach(button => {
                if (button.id === id && isRightAnswer) {
                    button.status = "right-answer";
                } else if (button.id === id && !isRightAnswer) {
                    button.status = "wrong-answer";
                    copyFromPrev.chanceLeft--;     
                };
            });
            return copyFromPrev;
        });
    };

    const handleResetButtonClick = () => {
        setGameStage(setInitialGameStage(props.wordList))
    };

    return (
        <main>
            <header>
                <h1>Assembly: Engame</h1>
                <p>Guess the word within 8 attempts to keep the programming world safe from Assembly!</p>
            </header>
            <GameDisplay answer = {gameStage.answer} userAnswer = {gameStage.userAnswer} chanceLeft = {gameStage.chanceLeft} gameResult = {gameResult} />
            <Buttons buttons = {gameStage.buttons} handleButtonClick = {handleButtonClick} gameResult = {gameResult} />
            {gameStage.userAnswer.join("") === gameStage.answer.join("") || gameStage.chanceLeft <= 0 ?
            <button type = "button" className = "newgame-button" onClick = {handleResetButtonClick}>New Game</button> : null}
        </main>
    )  
};