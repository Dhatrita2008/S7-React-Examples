import { useState } from 'react'
import Child from ',/Child';
export default funtion Parent()
{
    const[name,setName]=useState("n1")
    const[salary,setSalary]=useState(0)
    const[location,setLocation]=useState("11")
    
 function Display(){
     return(
        <div>
            Name:{name},
            <br/>
            Salary:<i class="fa fa-rupee"></i>
        </div>
     )

 }

}