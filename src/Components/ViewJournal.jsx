import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const ViewJournal = () => {
  let [individualJournal,setIndividualJournal]=useState(null)
  let {id}=useParams()
  useEffect(()=>{
    let fetchData=async()=>{
      let {data}=await axios.get(`http://localhost:3000/journals/${id}`)
      setIndividualJournal(data)
    }
    fetchData()
  })

  return (
    <article id="view_journal_page">
   
     {individualJournal==null?"Loading":<div id="individual_journal">
      <h1>{individualJournal.title}</h1>
      <img src={individualJournal.image} height={200} width={200}/>
      <p>{individualJournal.content}</p>
      <p>{individualJournal.date}</p>
      <p>{individualJournal.mood}</p>
      <p>{individualJournal.location}</p>
      {/* <img src={individualJournal.image} height={200} width={200}/> */}
   </div>
     }
   </article>
  )
}
export default ViewJournal