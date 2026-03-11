import './App.css'
import {useState} from "react";
import Auswahl from "./Auswahl.jsx";

function App() {

    const [winsPlayer1, setWinsPlayer1] = useState(0);
    const [winsPlayer2, setWinsPlayer2] = useState(0);
    const [amSpiel, setAmSpiel] = useState(true);
    const [playerName1, setPlayerName1] = useState("Player1");
    const [playerName2, setPlayerName2] = useState("Player2");
    const [auswahl, setAuswahl]= useState(true);

    return(
        <>
            <div id={"Auswahl"}>
                <Auswahl
                    winsPlayer1={winsPlayer1}
                    setWinsPlayer1={setWinsPlayer1}
                    winsPlayer2={winsPlayer2}
                    setWinsPlayer2={setWinsPlayer2}
                    amSpiel={amSpiel}
                    setAmSpiel={setAmSpiel}
                />
            </div>
        </>
    )
}

export default App

