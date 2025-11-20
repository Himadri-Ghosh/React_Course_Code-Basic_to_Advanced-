import React from "react";
import { useFormik } from "formik";
import validationrules from "./validcases";

export default function Valid1(){

  const formik = useFormik({
    initialValues:{
      unm:'',
      ag:'',
      dept:'',
      em:'',
      loc:''
    },
    validationSchema:validationrules,
    onSubmit:(data,action)=>{
        console.log(data);
        action.resetForm();
    }
  })

  return(
    <>
      <form onSubmit={formik.handleSubmit}>
          ENTER NAME : 
          <input type="text" name="unm" onChange={formik.handleChange} value={formik.values.unm}/>
          <span style={{color:"red", fontStyle:"italic"}}>
            {
              (formik.errors.unm && formik.touched.unm)?(formik.errors.unm):(null)
            }
          </span>
          <br /><br />
          ENTER AGE :
          <input type="number" name="ag" onChange={formik.handleChange} value={formik.values.ag}/>
          <span style={{color:"red", fontStyle:"italic"}}>
            {
              (formik.errors.ag && formik.touched.ag)?(formik.errors.ag):(null)
            }
          </span>
          <br /><br />
          ENTER DEPARTMENT :
          <input type="text" name="dept" onChange={formik.handleChange} value={formik.values.dept}/>
          <span style={{color:"red", fontStyle:"italic"}}>
            {
              (formik.errors.dept && formik.touched.dept)?(formik.errors.dept):(null)
            }
          </span>
          <br /><br />
          ENTER EMAIL : 
          <input type="email" name="em" onChange={formik.handleChange} value={formik.values.em}/>
            <span style={{color:"red", fontStyle:"italic"}}>
            {
              (formik.errors.em && formik.touched.em)?(formik.errors.em):(null)
            }
          </span>
          <br /><br />
          SELECT LOCATION : 
          <select name="loc" onChange={formik.handleChange} value={formik.values.loc}>
            <option value="">Choose Your City</option>
            <option value="Kolkata">Kolkata</option>
            <option value="Delhi">Delhi</option>
            <option value="Pune">Pune</option>
            <option value="Goa">Goa</option>
            <option value="Patna">Patna</option>
          </select>
          <span style={{color:"red", fontStyle:"italic"}}>
            {
              (formik.errors.loc && formik.touched.loc)?(formik.errors.loc):(null)
            }
          </span>
          <br /><br />
          <input type="submit" value="REGISTER" />
          <input type="button" value="RESET" onClick={formik.handleReset} />
      </form>
    </>
  )
}