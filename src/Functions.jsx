import { nanoid } from "nanoid";
export const setInitialGameStage = (wordList) => {
    const answer = wordList[Math.floor(Math.random() * wordList.length)].split("");
    return {
        answer,
        userAnswer: new Array(answer.length).fill(""),
        chanceLeft: 9,
        buttons: [
        {
            letter: "A",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "B",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "C",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "D",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "E",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "F",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "G",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "H",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "I",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "J",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "K",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "L",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "M",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "N",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "O",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "P",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "Q",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "R",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "S",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "T",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "U",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "V",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "W",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "X",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "Y",
            status: "unfilled",
            id: nanoid(),
        },
        {
            letter: "Z",
            status: "unfilled",
            id: nanoid(),
        }
        ]
    };
};