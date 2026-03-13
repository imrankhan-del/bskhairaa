import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App(props) {
  const[timer,SetTimer]=useState(30)
  const[Color,SetColor]=useState('red')
  function startTimer(){
    for( let i =0;i<=30;++i){
      setTimeout(() => {
        SetTimer(i)
      }, (i)*1000);
    }
  }
  useEffect(()=>{
    setTimeout(()=>{
 if(Color=='red'){
      SetColor('green')
     }
     else if(Color=='green'){
      SetColor('yellow')
     }
     else{
      SetColor('red')
     }
    },3000)
      
  },[Color])

  let redColor='white'
  let yellowColor='white'
  let greenColor='white'

  if(Color=='red'){
    redColor='red'
  }
  else if(Color=='green'){
    greenColor='green'

  }
  else{
    yellowColor='yellow'
  }
  return (  
  <div >
    <button style=
    {{backgroundColor:'green', 
      color:'white',border:'none',
      borderRadius:'2px',
      width:'100px',
      height:'30px'}}
    onClick={startTimer}
    >Start Timer</button>
    <h1>{`timer: ${timer}`}</h1>
    <progress value={timer} min='0' max='30'></progress>

    <div style={{backgroundColor:'black',
       height:'150px', 
       width:'40px',
       display:'flex', 
       flexDirection:'column',
       justifyContent:'center',
       alignItems:'center',
       gap:'10px'}}>

        <div style={{backgroundColor:redColor , 
          width:'30px',
          height:'20px', 
          borderRadius:'30px'}}></div>
        <div style={{backgroundColor:greenColor,
           width:'30px',
           height:'20px', 
           borderRadius:'30px'}}></div>
        <div style={{backgroundColor:yellowColor ,
           width:'30px',
           height:'20px',
            borderRadius:'30px'}}></div>
    </div>

          <input type="toggle" name="" id="" />

  </div>    
  

    
  )
}


export default App
