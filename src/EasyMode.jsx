import "./App.css"
import {useEffect, useState} from "react"

export default function EasyMode({winsPlayer1, setWinsPlayer1, winsPlayer2, setWinsPlayer2, amSpiel, setAmSpiel,
                                      setSchwierigkeit, schwierigkeit,setAuswahl}){

    const nums = Array.from({length: 9}, (_, index) => index);
    const [values, setValues] = useState(Array(nums.length).fill(""));
    const [player1, setPlayer1] = useState(true);
    const [botMoveO, setBotMoveO] = useState(false)

    /*function getValueForButton(id){
        return document.getElementById("button-number-" + id).value;
    }*/

    function checkWinner(board) {
        const winPatterns = [
            [0,1,2],[3,4,5],[6,7,8],
            [0,3,6],[1,4,7],[2,5,8],
            [0,4,8],[2,4,6]
        ];

        for (let [a,b,c] of winPatterns) {
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                return board[a];
            }
        }
        return null;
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
                return;
            }

            setPlayer1(false);
            setBotMoveO(true); // Bot darf erst los
        }
    }

    useEffect(() => {
        if(amSpiel && botMoveO){
            let searchButton = true;

            while(searchButton){
                const randomIndex = Math.floor(Math.random() * 9);
                if(!values[randomIndex]){
                    searchButton = false;
                    const newValues = [...values];
                    newValues[randomIndex] = "O";
                    setValues(newValues);

                    const winner = checkWinner(newValues);
                    if (winner) {
                        setAmSpiel(false);
                        setWinsPlayer2(winsPlayer2 + 1);
                        setBotMoveO(false);
                        return;
                    }

                    setPlayer1(true);
                    setBotMoveO(false);
                }
            }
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
            <h2 className={"scoreboard"}>{"Player1:" + " " + winsPlayer1 + " / " + "Easy Bot:" + " " + winsPlayer2}</h2>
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