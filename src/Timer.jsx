import { useEffect, useState } from "react"


function Timer(){
   const[timer,SetTimer]=useState(30)
   const[Color,SetColor]=useState('')

   
   useEffect(()=>{

        setTimeout(()=>{
        SetTimer(timer-1)
        },1000)

            if(timer<=0){
                SetColor('red')
            }
        if(timer>20){
            SetColor('green')
        }
        else if(timer>10&&timer<=20){
            SetColor('yellow')
        }
        else if(timer<=10){
            
            SetColor('red')
        }
   },[timer])
  
    return(
        <div style={{width:'200px', height:'300px' , backgroundColor:Color}}>
        <h1>here we code for dynamic timmer</h1>
        <h1>{timer}</h1>
       
        </div>
    )
}
export default Timer