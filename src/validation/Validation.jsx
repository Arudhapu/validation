export const validateField= (e,setErrors)=>{
    const {name,value}= e.target;

    let error = "" 
    
    if(name==="name" && value===""){
         error ="Name is required"
    }
   
    if(name==="email"){
        if(value===""){
              error ="Email is required"
        }
        else if(!value.includes("@")){
            error="email is invalid"
    }
    }

    if(name==="password" && value.length < 6){
         error ="Password must be at least 6 characters"
    }


    setErrors((prev)=>({
        ...prev,[name]:error
    }
))
}

