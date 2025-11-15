import SkullImage from "../assets/Skull-Emoji.png";
import { useRef } from "react";
export function GameDisplay (props) {
    const languagesObject = [{
        name: "HTML",
        color: "#E2680F"
        },
        {
        name: "CSS",
        color: "#328AF1"
        },
        {
        name: "Javascript",
        color: "#F4EB13"
        },
        {
        name: "React",
        color: "#2ED3E9"
        },
        {
        name: "Typescript",
        color: "#298EC6"
        },
        {
        name: "Node.js",
        color: "#599137"
        },
        {
        name: "Python",
        color: "#FFD742"
        },
        {
        name: "Ruby",
        color: "#D02B2B"
        },
        {
        name: "Assembly",
        color: "#2D519F"
        },
    ];

    const returnWrongAnswerText = (name) => {
        const frames = [
            `Farewell, ${name}`,
            `${name} bites the dust`,
            `The end of ${name} as we know it`,
            `R.I.P, ${name}`,
            `Oh no, not ${name}!`,
            `We'll miss you, ${name}`,
            `Gone, but not forgotten, ${name}`,
            `${name}, your watch has ended`,
            `Adios, ${name}`,
            `Off into the sunset, ${name}`,
            `${name}, it's been real`
        ];
        return frames[Math.floor(Math.random() * frames.length)];
    };

    const returnRightAnswerText = () => {
        const frames = [
            `Nice answer, or maybe you are just lucky!`,
            `The most intelligent in the world is afraid of you!`,
            `Look at how nerdy you are`,
            `Being smart must make life easy for you!`,
            `Only 1% people in the word can guess this`,
            `Your parents must be afraid of you`,
            `Now image what you can do if you use 1% of your brain`,
            `Humanity benefits the day you were born`,
        ];
        return frames[Math.floor(Math.random() * frames.length)];
    };

    const returnInteractiveText = (goneLanguage, savedGoneLanguage) => {
        if (goneLanguage > savedGoneLanguage) {
            const styles = {
                backgroundColor: goneLanguage < 9 ?"#713c97ff" : "#BA2A2A",
            };
            return <div style = {styles} className = "interactive-text">
                {goneLanguage < 9 ? returnWrongAnswerText(languagesObject[savedGoneLanguage].name)
                : <>
                    <b>Game Over!</b><span>You lose! Better start learning Assembly💀</span>
                  </>}
                </div>
        } else if (goneLanguage === savedGoneLanguage && props.userAnswer.some(letter => letter)) {
            const styles = {
                backgroundColor: "#58c151ff"
            };
            return <div style = {styles} className = "interactive-text">
                    {props.answer.join("") === props.userAnswer.join("") ? "Congratulation! You won the game 🎉" : returnRightAnswerText()}
                </div>
        };
    };

    let savedGoneLanguage = useRef(0);
    let goneLanguage = 9 - props.chanceLeft;
    const interactiveText = returnInteractiveText(goneLanguage, savedGoneLanguage.current);
    savedGoneLanguage.current = goneLanguage;

    const languagesJSX = languagesObject.map(language => {
        goneLanguage -= 1;
        const className = `language ${goneLanguage >= 0 ? "gone" : "alive"}`;
        const styles = {"backgroundColor": language.color}
        return (
            <div className = {className} style = {styles}>
                <span>{language.name}</span>
                {goneLanguage >= 0 ? <div className = "image-container">
                    <div className = "screen"></div>
                    <img src = {SkullImage} />
                </div> : null}
            </div>
        )
    });

    const answerDisplayBoxesJSX = props.userAnswer.map((letter, index) => {
        if (props.gameResult !== "lose") {
            return (
                <div style = {{color: props.gameResult === "playing" ? "white" : "rgb(109, 203, 38)"}} className = "answer-boxes">{letter}</div>
            )
        } else if (props.gameResult === "lose") {
            return (
                <div style = {{color: props.userAnswer[index] === props.answer[index] ? "white" : "rgb(208, 35, 35)"}} className = "answer-boxes">{props.answer[index]}</div>
            )
        }; 
    });

    return (
        <section className = "game-display">
            {interactiveText}
            <div className = "programming-languages-container">
                {languagesJSX}
            </div>
            <div className = "user-answer-display">
                {answerDisplayBoxesJSX}
            </div>
        </section>
    )
}