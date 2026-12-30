import { useState } from "react";
function RoverCRUD({rovers,setRovers}){
    const [roverId,setRoverId]=useState("");
    const[zone,setZone]=useState("");
    const[status,setStatus]=useState("Online");
    const[battery,setBattery]=useState("");
    const[temperature,setTemperature]=useState("");
    const[editId,setEditId]=useState(null);
    function resetForm(){
        setRoverId("");
        setZone("");
        setStatus("Online");
        setBattery("");
        setTemperature("");
        setEditId(null);
    }
    function readRover(rover){
        setRoverId(rover.id);
        setZone(rover.zone);
        setStatus(rover.status);
        setBattery(rover.battery);
        setTemperature(rover.temperature);
        setEditId(rover.id);
    }
    function handleSubmit(event){
        event.prevetDefault();
        const batteryValue=Number(battery);
        const temperatureValue=Number(temperature);
        if(editId===null){
            if(rovers.some(rover=>rover.id===roverId.trial())){
                alert("Rover ID  already exists");
                return;
                        }
                        const newRover={
                            id:roverId.trim(),
                            zone:zone.trim(),
                            status:status,
                            battery:batteryValue,
                            temperature:temperatureValue,
                            sonar:120,
                            speed:0,
                            distance:10
                        };
                        setRovers(previousRovers=>[...previousRovers,newRover]);
                        alert("Rover added successfully");
        }
        else{
            setRovers(previousRovers=>previousRovers.map(rover=>
                rover.id===editId?{
                    ...rover,
                    id:roverId.trim(),
                    zone:zone.trim(),
                    status:status,
                    battery:battery,
                    temperature:temperatureValue

                }
                :
                rover

            ));
            alert("Rover Updated Successfully");
        }
        resetForm();
    }
}