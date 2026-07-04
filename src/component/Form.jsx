import { validateField } from "../validation/Validation"
import { useActionState } from "react"

        async function handleSubmit(prevState,formData){
            const data = Object.fromEntries(formData)
    
            if(!data.email.includes("@")){ 
                alert("email is invalid")
                 return }
            console.log(data)

        return{
                message :" Submitted successfully"
            }
        }

export default function Form({errors,setErrors,children}){

const [state,formAction] = useActionState(handleSubmit,{message:""})

    return(
    <div  className="min-h-screen bg-gray-200 flex items-center justify-center">
        
        <form  action={formAction} 
        className="w-full max-w-md shadow-lg bg-white rounded-xl p-8">

        <h2 className="text-3xl font-bold text-center text-emerald-700">
          Registration Form
        </h2>

            <label className="block mb-2 font-medium text-gray-700">Enter your name</label>
            <input type="text"
            name="name"
            onBlur={(e) => validateField(e,setErrors)} required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 "/>
            <p className="text-red-500 text-sm mt-1">{errors.name}</p>

            <label className="block mb-2 font-medium text-gray-700">Enter your email</label>
            <input type="text" 
            name="email"
            onBlur={(e) => validateField(e,setErrors)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 "/>
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>

            <label className="block mb-2 font-medium text-gray-700">Enter your password</label>
            <input type="text"
            name="password" 
            onBlur={(e) => validateField(e,setErrors)}
            minLength={6} required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 "/>
            <p className="text-red-500 text-sm mt-1">{errors.password}</p>

            {children}
            <p className="text-green-600 mt-3">{state.message}</p>

        </form>
    </div>
    
)
}