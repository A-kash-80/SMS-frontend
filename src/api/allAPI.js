import apiService from "./apiService";

//account APIs
export const registerAPI=async(reqBody)=>apiService('POST','/register',reqBody)
export const loginAPI=async(reqBody)=>apiService('POST','/login',reqBody)

//get all student api
export const allStudentAPI=async()=>{
   const token = sessionStorage.getItem('token')
   return await apiService('GET',`/all-std`,{}, {
      Authorization: `Bearer ${token}`
   })
}

// single student api
export const singleStudentAPI=async(id)=>{
   const token = sessionStorage.getItem('token')
   return await apiService('GET',`/get-std/${id}`,{}, {
      Authorization: `Bearer ${token}`
   })
}

//add student api
export const addStudentAPI=async(reqBody)=>{
   const token = sessionStorage.getItem('token')
   return await apiService('POST',`/add`,reqBody, {
      Authorization: `Bearer ${token}`
   })
}

//edit student api
export const editStudentAPI=async(id,reqBody)=>{
   const token = sessionStorage.getItem('token')
   return await apiService('PUT',`/edit/${id}`,reqBody, {
      Authorization: `Bearer ${token}`
   })
}

//delete student api
export const dltStudentAPI=async(id)=>{
   const token = sessionStorage.getItem('token')
   return await apiService('DELETE',`/dlt/${id}`,{}, {
      Authorization: `Bearer ${token}`
   })
}
