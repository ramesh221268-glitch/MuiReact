import React from 'react'
import {useState, createContext} from 'react'
import Usestatehook from './Usestate/Usestatehook'
import Useeffectt1 from './Useeffecthook/Useeffectt1'
import Audioref from './Useref/Audioref'
import Productprice from './Usememo/Productprice'
import Todocallback from './Usecallback/Todocallback'
import First from './Usecontext/first'
import UserReducer from './UserReducer'
import Muireact from './Muireact'



export const theamprovider=createContext();
export default function App() {
  const[theam,settheam]=useState("light")
 
  const toggle=()=>{
    settheam(theam==="light"?"dark":"light")
  }
  return (
   <div>
    <Muireact/>
  
    {/* <Usestatehook/>
    <Useeffectt1/>
    <Audioref/>
    <Productprice/>
    <Todocallback/>
    <div style={{border:"1px solid black", padding:"10px", margin:"10px"}}>
        <theamprovider.Provider value={theam} >
        <button onClick={toggle}>Toggle</button>
        <First/>
        </theamprovider.Provider> 
     </div>
     <UserReducer/> */}
   </div>
  )
}
