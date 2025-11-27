import React from 'react'
import { useState } from 'react'
import { addTopic } from '../../firebaseBackend'

export const AddTopic = () => {
    const [newTopic, setNewTopic] = useState("")

    const handleAddTopic = ()=>{
        if (newTopic) {
            addTopic(newTopic)
        }
    }

  return (
    <div>
      <input onChange={(e)=>setNewTopic(e.target.value)} value={newTopic} type="text" />
      <button onClick={handleAddTopic}>Új témakör hozzáadása</button>
    </div>
  )
}


