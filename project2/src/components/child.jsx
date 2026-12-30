export default function Child (props){
    function changeFun(){
        var name =document.getElementById("idname").Value;
        var salary=document.getElementsByName("tb")[0].Value;
        var location=document.getElementsByName("tb")[1].Value;
        props.changeUser(name, salary,location)
   }
   return(
    <div>
         Name:< input type="text" id="idname" />
         Salary:
    </div>
   
   )
}