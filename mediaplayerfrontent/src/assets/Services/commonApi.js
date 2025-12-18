import axios from "axios";

const commonAPI= async(httpMethod,url,reqbody)=>{

    const reqConfiq={
        method:httpMethod,
        url,
        data:reqbody
    }
   return await axios(reqConfiq).then(res=>{
        return res
    }).catch(err=>{
        return err
    })
}
export default commonAPI;