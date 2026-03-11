import "./App.css"
import {useEffect, useState} from "react"

export default function EasyMode({winsPlayer1, setWinsPlayer1, winsPlayer2, setWinsPlayer2, amSpiel, setAmSpiel,
                                     setSchwierigkeit, schwierigkeit,setAuswahl}){

    const nums = Array.from({length: 9}, (_, index) => index);
    const [values, setValues] = useState(Array(nums.length).fill(""));
    const [player1, setPlayer1] = useState(true);

    /*function getValueForButton(id){
        return document.getElementById("button-number-" + id).value;
    }*/

    useEffect(() => {
        if(amSpiel){
            for(let i = 0; i <=7; i+=3){
                if(values[i]){
                    if(values[i] === values[i+1] && values[i] === values[i+2]){
                        setAmSpiel(false);
                        console.log("YayMF");
                    }
                }
            }
        }
    }, [values]);

    function onClickTicTacToeButton(index){
        if(amSpiel && player1 && !values[index]) {
            // Spielerzug
            const newValues = [...values];
            newValues[index] = "X";
            setValues(newValues);

            setPlayer1(false);


            setTimeout(() => botMove(), 1000);


        }
    }

    function botMove(){
        if(amSpiel){
            let searchButton = true;
            let randomIndex;
            while(searchButton){
                randomIndex = Math.floor(Math.random() * 9);
                if(!values[randomIndex]){
                    searchButton = false;
                    const newValues = [...values];
                    newValues[randomIndex] = "O";
                    setValues(newValues);
                    setPlayer1(true);
                }
            }
        }
    }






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
            <h2 className={"scoreboard"}>HACKER BOT</h2>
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