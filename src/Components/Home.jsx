import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Navbar from './Navbar'
import { useNavigate } from 'react-router-dom'
import { FcMindMap } from "react-icons/fc";

const Home = () => {
  let [journalData,setJournalData]=useState(null)
  useEffect(()=>{
  let fetchData=async()=>{
   let {data}=await axios.get("http://localhost:3000/journals")
   setJournalData(data)
  }
  fetchData()
  },[])
  let navigate=useNavigate()
  let handleDelete=(id)=>{
    axios.delete(`http://localhost:3000/journals/${id}`)
    location.reload()
  }
  return (
    <article id="home-page">
    <Navbar/>
    <div id="home_page_data">
      <h1 id="heading">JOURNALS DATA
        <img src="/public/intellectual.gif" height={50} width={50}/>
         <FcMindMap />
</h1>
      <table border={1} rules='all' width="100%" cellPadding="20" >
        <thead id="thead">
          <tr id="row1">
          <th>S.No</th>
          <th>Title</th>
          <th>Content</th>
          <th>Date</th>
          <th>Mood</th>
          <th>Location</th>
          <th>Image</th>
          <th>Changes</th>
          </tr>
        </thead>
        <tbody>
          {
            journalData==null?<tr><td>Loading...</td></tr>:
            journalData.map((journalObj,index)=>{
              return <tr key={journalObj.id} id="next_row">
                <td>{index+1}</td>
                <td>{journalObj.title}</td>
                <td>{journalObj.content}</td>
                <td>{journalObj.date}</td>
                <td>{journalObj.mood}</td>
                <td>{journalObj.location}</td>
                <td><img src={journalObj.image} height={100} width={100}/></td>
                <td ><div id="change_btns"><button className="btn" onClick={()=>navigate(`view-journal/${journalObj.id}`)}>View</button><button className="btn" onClick={()=>navigate(`update-journal/${journalObj.id}`)}>Update</button><button className="btn" onClick={()=>handleDelete(journalObj.id)}>Delete</button></div></td>
              </tr>
              
            })
          }
        </tbody>
      </table>

    </div>
    </article>
  )
}

export default Home