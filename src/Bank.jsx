import { useState } from "react"

export default function Bank() {
    const [deposite, setDeposite] = useState(0);
    const [Withdraw, setWithdraw] = useState(0);
    const [balance, setBalance] = useState(0);

    const handleDeposite = (value) => {
        const newDeposite = deposite + value;
        setDeposite(newDeposite);
        const newBalance = balance + value;
        setBalance(newBalance)

    }

    const handlewithdraw = (value) => {


        if (Withdraw < deposite) {
            const newWithdraw = Withdraw + value;
            setWithdraw(newWithdraw);
            const newBalance2 = balance - value;
            setBalance(newBalance2)
        }

    }

    const bankDesign = {
        border : '2px solid Green',
        borderRadius : '10px',
        
    }





    return (
        <div style={bankDesign}>

           
            <h3>Deposite : {deposite}</h3>
            {
                deposite < Withdraw ? <h3>Withdraw: {deposite}</h3> : <h3>Withdraw: {Withdraw} </h3>
            }

            {
                deposite <= Withdraw ? <h3>Balance : 0</h3> : <h3>Balance : {balance}</h3>
            }

            <button style={{backgroundColor:'green',margin:'15px',color:'white' }} onClick={() => handleDeposite(20)}>Deposite</button>
            <button style={{backgroundColor:'red',color:'white'}} onClick={() => handlewithdraw(10)}>Withdraw</button>


        </div>
    )

}