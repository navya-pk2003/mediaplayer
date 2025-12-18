import commonAPI from "./commonApi";
import SERVER_URL from "./server_url";

//api for add video
 export const addVideoApi=async(reqbody)=>{
  return await  commonAPI("POST",`${SERVER_URL}/allvideos`,reqbody)
 }
 //api for get videos
  export const getVideoApi=async()=>{
    return await commonAPI("GET",`${SERVER_URL}/allvideos`)
  }
  //api for deleting videos

  export const deleteVideoApi=async(videoId)=>{
    return await commonAPI("DELETE",`${SERVER_URL}/allvideos/${videoId}`,"")
  }
  //api for save history

  export const saveHistoryApi=async(reqbody)=>{
    return await commonAPI("POST",`${SERVER_URL}/history`,reqbody)
  }
  //api get history
 export const getHistoryApi=async()=>{
  return await  commonAPI("GET",`${SERVER_URL}/history`,"")}

  //api for deleting videos

  export const deleteHistoryApi=async(videoId)=>{
    return await commonAPI("DELETE",`${SERVER_URL}/history/${videoId}`,"")
  }

  //api for add video
 export const addCategoryApi=async(reqbody)=>{
  return await  commonAPI("POST",`${SERVER_URL}/category`,reqbody)
 }
 //api for get category

  export const displayCategoryAPI=async()=>{
   return await commonAPI("GET",`${SERVER_URL}/category`,)
  }
  //api for delete category
  export const deleteCategoryApi=async(videoId)=>{
    return await commonAPI("DELETE",`${SERVER_URL}/category/${videoId}`,"")
  }