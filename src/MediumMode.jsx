import "./App.css"
import {useEffect, useState} from "react"

export default function EasyMode({winsPlayer1, setWinsPlayer1, winsPlayer2, setWinsPlayer2, amSpiel, setAmSpiel,
                                     setSchwierigkeit, schwierigkeit,setAuswahl}){

    const nums = Array.from({length: 9}, (_, index) => index);
    const [values, setValues] = useState(Array(nums.length).fill(""));
    const [player1, setPlayer1] = useState(true);
    const [botMoveO, setBotMoveO] = useState(false)
    const winPatterns = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];

    /*function getValueForButton(id){
        return document.getElementById("button-number-" + id).value;
    }*/

    function checkWinner(board) {
        for (let [a,b,c] of winPatterns) {
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                return board[a];
            }
        }
        return null;
    }

    function botMediumMove(values) {
        // 1. Versuch: Bot gewinnt selbst
        for (let [a,b,c] of winPatterns) {
            if (values[a] === "O" && values[b] === "O" && !values[c]) return c;
            if (values[a] === "O" && values[c] === "O" && !values[b]) return b;
            if (values[b] === "O" && values[c] === "O" && !values[a]) return a;
        }

        // 2. Versuch: Gegner blocken
        for (let [a,b,c] of winPatterns) {
            if (values[a] === "X" && values[b] === "X" && !values[c]) return c;
            if (values[a] === "X" && values[c] === "X" && !values[b]) return b;
            if (values[b] === "X" && values[c] === "X" && !values[a]) return a;
        }

        // 3. Zufall
        let freeFields = values.map((v,i) => v ? null : i).filter(i => i !== null);
        return freeFields[Math.floor(Math.random() * freeFields.length)];
    }

    function onClickTicTacToeButton(index){
        if(amSpiel && player1 && !values[index]) {
            const newValues = [...values];
            newValues[index] = "X";
            setValues(newValues);

            const winner = checkWinner(newValues);
            if (winner) {
                setAmSpiel(false);
                setWinsPlayer1(winsPlayer1 + 1);
                return; // Bot nicht mehr dran
            }

            setPlayer1(false);
            setBotMoveO(true);
        }
    }

    useEffect(() => {
        if(amSpiel && botMoveO){
            const move = botMediumMove(values);
            if (move !== undefined) {
                const newValues = [...values];
                newValues[move] = "O";
                setValues(newValues);

                const winner = checkWinner(newValues);
                if (winner) {
                    setAmSpiel(false);
                    setWinsPlayer2(winsPlayer2 + 1);
                    setBotMoveO(false);
                    return;
                }
            }
            setPlayer1(true);
            setBotMoveO(false);
        }
    }, [botMoveO]);

    function onClickRestartGame(){
        setAmSpiel(true);
        setValues(Array(9).fill(""));
    }

    function onClickBackToSelection(){
        setWinsPlayer1(0);
        setWinsPlayer2(0);
        setAuswahl(true);
        setSchwierigkeit({
            ...schwierigkeit,
            easy: false
        })
    }
    return (
        <>
            <h2 className={"scoreboard"}>{"Player1:" + " " + winsPlayer1 + " / " + "Medium Bot:" + " " + winsPlayer2}</h2>
            <div className={"TicTacToeFeld"}>
                {nums.map((num, index) => (
                    <input
                        id={"button-number-" + index}
                        key={num}
                        className="ButtonsTicTacToe"
                        type="button"
                        value={values[index]}
                        onClick={() => onClickTicTacToeButton(index)}
                    />
                ))}
            </div>
            <input type={"button"} value={"restart Game"} className={"restartGame"} onClick={onClickRestartGame}/>
            <input type={"Button"} value={"Back to selection"} className={"SelectionButton"} onClick={onClickBackToSelection}/>
        </>
    )
}