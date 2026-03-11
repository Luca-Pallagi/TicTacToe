export default function TicTacToe({winsPlayer1, setWinsPlayer1, winsPlayer2, setWinsPlayer2, amSpiel, setAmSpiel,
                                      setSchwierigkeit, schwierigkeit,setAuswahl}){

    const nums = Array.from({length: 9}, (_, index) => index);
    var player1 = true;


    function onClickTicTacToeButton(e){
        if(amSpiel){
            if(!e.target.value){
                if(player1){
                    e.target.value = "X";
                    player1 = !player1;
                }else if(!player1){
                    e.target.value = "O";
                    player1 = !player1;
                }
            }
        }
        winorlose()
    }

    function getValueForButton(id){
        return document.getElementById("button-number-" + id).value;
    }

    function winorlose(){
        if(amSpiel){
            for(let i = 0; i <= 7; i+=3){
                if(getValueForButton(i)){
                    if(getValueForButton(i) === getValueForButton(i+1) && getValueForButton(i) === getValueForButton(i+2)){
                        setAmSpiel(false);
                        getValueForButton(i) === "X" ? setWinsPlayer1(winsPlayer1 + 1) : setWinsPlayer2(winsPlayer2 + 1);
                    }
                }
            }
            for(let i = 0; i <= 4; i++){
                if(getValueForButton(i)){
                    if(getValueForButton(i) === getValueForButton(i+3) && getValueForButton(i) === getValueForButton(i+6)){
                        setAmSpiel(false);
                        getValueForButton(i) === "X" ? setWinsPlayer1(winsPlayer1 + 1) : setWinsPlayer2(winsPlayer2 + 1);

                    }
                }
            }
            if(getValueForButton(0)){
                if(getValueForButton(0) === getValueForButton(4) && getValueForButton(0) === getValueForButton(8)){
                    setAmSpiel(false);
                    getValueForButton(0) === "X" ? setWinsPlayer1(winsPlayer1 + 1) : setWinsPlayer2(winsPlayer2 + 1);
                }
            }
            if(getValueForButton(2)){
                if(getValueForButton(2) === getValueForButton(4) && getValueForButton(2) === getValueForButton(6)){
                    setAmSpiel(false);
                    getValueForButton(2) === "X" ? setWinsPlayer1(winsPlayer1 + 1) : setWinsPlayer2(winsPlayer2 + 1);
                }
            }
        }
    }

    function onClickRestartGame(){
        setAmSpiel(true);
        for(let i =0; i !== 9; i++){
            document.getElementById("button-number-" + i).value = "";
        }
    }

    function onClickBackToSelection(){
        setWinsPlayer1(0);
        setWinsPlayer2(0);
        setAuswahl(true);
        setSchwierigkeit({
            ...schwierigkeit,
            pVsP: false
        })
    }
    return (
        <>
            <h2 className={"scoreboard"}>{"Player1:" + " " + winsPlayer1 + " / " + "Player2:" + " " + winsPlayer2}</h2>
            <div className={"TicTacToeFeld"}>
                {
                    nums.map((value, ) => (
                        <input key={value} id={"button-number-" + value} className={"ButtonsTicTacToe"} type="button"
                               onClick={(e) => onClickTicTacToeButton(e)}/>
                    ))
                }
            </div>
            <input type={"button"} value={"restart Game"} className={"restartGame"} onClick={onClickRestartGame}/>
            <input type={"Button"} value={"Back to selection"} className={"SelectionButton"} onClick={onClickBackToSelection}/>
        </>
    )
}