import { useForm } from "react-hook-form";

function About(){
  const{register,handleSubmit,formState:{errors}}= useForm();

   const myonSubmit =(data)=>{
    console.log(data);
   }
    return(
        <>
          <form onSubmit={handleSubmit(myonSubmit)}>
            <input
             {...register('fname',{required:"can not be blank",maxLength:{
              value:10,
              message:"should be 10"
             },
            minLength:{
              value:3,
              message:"Greater than 3"
            }
            })}
            />
            {errors.fname && (
                <span style={{ color: "red" }}>{errors.fname.message}</span>
              )}
            <br/><br/>

            <input
            {...register('lname',{required:"can not be blank"})}
            />
                {errors.lname && (
                <span style={{ color: "red" }}>{errors.lname.message}</span>
              )}
            <br/><br/>

             <input type="email"
             {...register('email')}
            /><br/><br/>

             <input type="password"
             {...register('password',{required:"can not be blank",
              pattern:{
                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~])[A-Za-z\d!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]{8,}$/,
             message:"Password must be at least 8 characters and include uppercase, lowercase, number and special character"
    
              }
             })}
            />
            {errors.password && (
                <span style={{ color: "red" }}>{errors.password.message}</span>
              )}
            <br/><br/>

            <input type="number"
             {...register('age',{required:"can not be blank",
              min:{
                 value:18,
                 message:"minimum age 18"
              },
              max:{
                value:65,
                message:"maximum age 65"
              }
             })}
            />
            {errors.age && (
                <span style={{ color: "red" }}>{errors.age.message}</span>
              )}
            <br/><br/>

             <textarea
                {...register('address')}
             />
             <select
             {...register('country')}
             >

                 <option value="USA">USA</option>
                 <option value="UK">UK</option>
                 <option value="JAPAN">JAPAN</option>
             </select>

            <input type="checkbox"
            {...register('subscribe')}
            />
            <button>Submit</button>

          </form>
        </>
    )
}
export default About;