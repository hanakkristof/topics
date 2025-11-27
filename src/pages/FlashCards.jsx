import React from 'react'
import { AddTopic } from '../components/AddTopic'
import { useParams } from 'react-router'

export const FlashCards = () => {
  const {id} = useParams()
  console.log(id);
  
  return (
    <div>
      
      
    </div>
  )
}


