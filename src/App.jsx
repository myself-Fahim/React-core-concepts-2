import './App.css'
import Bank from './Bank'
function App() {

  const showClicked = ()=>{
    alert('Button Clicked')
  }
  
  const add =(number,toadd)=>{
     const total = number+toadd
     alert(`Result : ${total}`)
  }

return (
    <>
      <h1>Bank Transaction</h1>
      <Bank></Bank>
      {/* <button style={{display:'block',margin:'auto'}} onClick={showClicked}>Click</button>
      <button style={{display:'block',margin:'auto'}} onClick={()=>add(30,40)}>Add</button>
      <button style={{display:'block',margin:'auto'}} onClick={function sub(){
        alert('Substraction Function');
      }}>Sub</button> */}

    </>
  )
}

export default App
