import {useState} from "react";
import TicTacToe from "./TicTacToe.jsx";
import EasyMode from "./EasyMode.jsx";
import MediumMode from "./MediumMode.jsx"
import HardMode from "./HardMode.jsx"
import "./App.css"

export default function Auswahl({winsPlayer1, setWinsPlayer1, winsPlayer2, setWinsPlayer2, amSpiel, setAmSpiel}){

    const [auswahl, setAuswahl] = useState(true)
    const [schwierigkeit, setSchwierigkeit] = useState({
        pVsp: false,
        easy: false,
        medium: false,
        hard: false
    });

    function onClickButtonPlayer(){
        setAuswahl(false);
        setSchwierigkeit({
            ...schwierigkeit,
                pVsp: true
            }
        )
    }
    function onClickButtonEasy(){
        setAuswahl(false);
        setSchwierigkeit({
            ...schwierigkeit,
            pVsp: false,
            easy: true
        })
    }
    function onClickButtonMedium(){
        setAuswahl(false);
        setSchwierigkeit({
            ...schwierigkeit,
            medium: true
        })
    }
    function onClickButtonHard(){
        setAuswahl(false);
        setSchwierigkeit({
            ...schwierigkeit,
            hard: true
        })
    }

    if(auswahl){
        return(
            <>
                <div id={"ButtonsAuswahl"}>
                    <button id={"pVsp"} onClick={onClickButtonPlayer}>Player VS Player</button>
                    <button id={"easy"} onClick={onClickButtonEasy}>Easy Mode</button>
                    <button id={"medium"} onClick={onClickButtonMedium}>Medium Mode</button>
                    <button id={"hard"} onClick={onClickButtonHard}>Hard Mode</button>
                </div>
            </>
        )
    } else if (schwierigkeit.pVsp) {
        return(
            <>
                <div className={"WholePlay"}>
                    <TicTacToe
                        winsPlayer1={winsPlayer1}
                        setWinsPlayer1={setWinsPlayer1}
                        winsPlayer2={winsPlayer2}
                        setWinsPlayer2={setWinsPlayer2}
                        amSpiel={amSpiel}
                        setAmSpiel={setAmSpiel}
                        setSchwierigkeit={setSchwierigkeit}
                        setAuswahl={setAuswahl}
                        schwierigkeit={schwierigkeit}
                    />
                </div>
            </>
        )
    }else if (schwierigkeit.easy){
        return(
            <>
                <div className={"WholePlay"}>
                    <EasyMode
                        winsPlayer1={winsPlayer1}
                        setWinsPlayer1={setWinsPlayer1}
                        winsPlayer2={winsPlayer2}
                        setWinsPlayer2={setWinsPlayer2}
                        amSpiel={amSpiel}
                        setAmSpiel={setAmSpiel}
                        setSchwierigkeit={setSchwierigkeit}
                        setAuswahl={setAuswahl}
                        schwierigkeit={schwierigkeit}
                    />
                </div>
            </>
        )
    }else if (schwierigkeit.medium){
        return(
            <>
                <div className={"WholePlay"}>
                    <MediumMode
                        winsPlayer1={winsPlayer1}
                        setWinsPlayer1={setWinsPlayer1}
                        winsPlayer2={winsPlayer2}
                        setWinsPlayer2={setWinsPlayer2}
                        amSpiel={amSpiel}
                        setAmSpiel={setAmSpiel}
                        setSchwierigkeit={setSchwierigkeit}
                        setAuswahl={setAuswahl}
                        schwierigkeit={schwierigkeit}
                    />
                </div>
            </>
        )
    }else if (schwierigkeit.hard){
        return(
            <>
                <div className={"WholePlay"}>
                    <HardMode
                        winsPlayer1={winsPlayer1}
                        setWinsPlayer1={setWinsPlayer1}
                        winsPlayer2={winsPlayer2}
                        setWinsPlayer2={setWinsPlayer2}
                        amSpiel={amSpiel}
                        setAmSpiel={setAmSpiel}
                        setSchwierigkeit={setSchwierigkeit}
                        setAuswahl={setAuswahl}
                        schwierigkeit={schwierigkeit}
                    />
                </div>
            </>
        )
    }
}