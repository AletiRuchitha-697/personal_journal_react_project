import { useFormik } from 'formik'
import React, { useEffect } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify';


const UpdateJournal = () => {
  let formik=useFormik({
    initialValues:{
      title:"",
      content:"",
      date:"",
      mood:"Happy😁",
      location:"",
      image:""
    },
     onSubmit:(details,{resetForm})=>{
    axios.put(`http://localhost:3000/journals/${id}`,details)
    toast.success("Data successfully stored ")
    resetForm()
    setTimeout(()=>{
      navigate("/")
    },4000)
     }
  })
  let {id}=useParams()
  useEffect(()=>{
    let fetchData=async()=>{
      let{data}=await axios.get(`http://localhost:3000/journals/${id}`)
      formik.setValues(data)
    }
    fetchData()
  },[])
  let navigate=useNavigate()
  // console.log(formik)
 let {title,content,date,mood,location,image}=formik.values
  let handleImageChange=(e)=>{
     let file=e.target.files[0]
     if(file){
       let reader=new FileReader() //(FileReader() is a constructor which is used to read the file )
       reader.onload=()=>{
        formik.setFieldValue("image",reader.result)
       }
       reader.readAsDataURL(file) //onload is not work unless until readAsDataUrl() being called
     }
  }
 
  return (
    <>
    <header className="journal-header">
      Update Journal...✌️☮️ 
    </header>
    <div id="create_journal_page">
      <section className="journal-form-section">
        <form onSubmit={formik.handleSubmit}>
          <div className="form_group">
            <label htmlFor="title">Title:</label> 
            <input type="text" id="title" name="title"value={title} onChange={formik.handleChange} required/>
          </div>
          <div className="form_group">
        <label htmlFor="content"> Content:</label>
           <textarea name="content" id="content" value={content} onChange={formik.handleChange} required></textarea>
          </div>
          <div className="form_group">
             <label htmlFor="date">Date:</label>
             <input type="date" name="date" id="date"value={date} onChange={formik.handleChange} required/>
          </div>
          <div className="form_group">
           <label htmlFor="mood">Mood:</label>
           <select name="mood" id="mood"value={mood} onChange={formik.handleChange} required>
            <option disabled >Selected Mood</option>
            <option value="Happy 😁">Happy😁</option>
            <option value="Sad😔">Sad😔</option>
            <option value="Angry😡">Angry😡</option>
            <option value="Confused😵">Confused😵</option>
           </select>
          </div>
          <div className="form_group">
             <label htmlFor="location">Location:</label>
             <input type="text" id="location" name="location"value={location} onChange={formik.handleChange} required/>
          </div>
          <div className="form_group">
            <label htmlFor="image">Image:</label>
            <input type="file" id="image" name="image" onChange={handleImageChange} required/>
           </div>
           <div className="form_actions">
            <input type="submit" value="Update"/>
            <input type="button"value="Go Back To Home Page" onClick={()=>navigate("/")}/>
           </div>
        </form>
    </section>
    </div>
    <ToastContainer />
    </>
  )
}

export default UpdateJournal