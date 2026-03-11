export function winorlose(amSpiel, setAmSpiel, setWinsPlayer1, winsPlayer1, setWinsPlayer2, winsPlayer2, getValueForButton){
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