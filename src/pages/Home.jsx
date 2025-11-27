import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { readTopicsOnce } from '../../firebaseBackend'

export const Home = () => {
    const [topics, setTopics] = useState([])
    const navigate = useNavigate()

    useEffect(()=>{
        readTopicsOnce(setTopics)
    },[])
    


    return (
        <div style={{display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100vh", width:"100vw", gap:"20px"}}>
            <h1>Válassz témakört</h1>
            <div style={{display:"flex", flexDirection:"column", maxWidth:"500px", gap:"20px", alignItems:"center", justifyContent:"center"}}>
                {topics && topics.length>0 && topics.map(obj=><button onClick={()=>navigate("/topic/"+ obj.id)} key={obj.id} className='topicButton'>{obj.name}</button>)} 
            </div>
            <button onClick={()=>navigate("/addtopic")}>Add Topic</button>
        </div>
    )
}


