import { useState } from "react";

function Reg(){
  const[err,setErr]= useState({});
 const [fromdata,setFromData]= useState({
    name:'',
    email:'',
    password:'',
    dob:'',
    phone:'',
    address:'',
    con:'',
    sub:false
  })
  function validate10Digit(phone){
    const regex =/^\d{10}$/;
    return regex.test(phone);
  }
  const onsubmitHandler =(event)=>{
    event.preventDefault();
    setErr({});
    if(fromdata.name ==='' || fromdata.name === null){
      setErr({
        errName:'name can not br blank'
      })
    }
    else if(fromdata.email ==='' || fromdata.email === null){
      setErr({
        errName1:'name can not br blank'
      })
    }
    else if(fromdata.password ==='' || fromdata.password.length>9){
      setErr({
        errName2:'length shoud be in range  3 to 9'
      })
    }
     else if(fromdata.phone.length !== 10 && !validate10Digit(fromdata.phone)){
      setErr({
        errName3:'phone number shouid be 10 digit'
      })
    }
    else{
      console.log(fromdata);

    }
  }

  
  const onChangeHandler =(event)=>{
    setFromData({
      ...fromdata,
      [event.target.name]:event.target.type ==='checkbox'?event.target.checked:event.target.value
    })

  }
    return(
        <>
        <h1>Multipal Input From</h1>
        <br/>
          <form onSubmit={onsubmitHandler}>
            <input type="text"name="name"value={fromdata.name} onChange={onChangeHandler}/>
            {err.errName && <span style={{color:'red'}}>{err.errName}</span>}
            <br/><br/>
            <input type="email"name="email"value={fromdata.email} onChange={onChangeHandler}/>
            {err.errName1 && <span style={{color:'red'}}>{err.errName1}</span>}
            <br/><br/>
            <input type="password"name="password"value={fromdata.password} onChange={onChangeHandler}/>
             {err.errName2 && <span style={{color:'red'}}>{err.errName2}</span>}
            <br/><br/>
            <input type="date"name="dob"value={fromdata.dob}onChange={onChangeHandler}/><br/><br/>
            <input type="tel"name="phone"value={fromdata.phone} onChange={onChangeHandler}/>
             {err.errName3 && <span style={{color:'red'}}>{err.errName3}</span>}
            <br/><br/>

            <textarea name="address"value={fromdata.address} onChange={onChangeHandler}>
              
            </textarea><br/><br/>
            

              <select name="con" value={fromdata.con}onChange={onChangeHandler}><br/><br/>
                <option value="INDIA">INDIA</option>
                <option value="IRAN">IRAN</option>
                <option value="JAPAN">JAPAN</option>
                <option value="UK">UK</option>
              </select><br/><br/>
              <input type="checkbox"name="sub"value={fromdata.sub} onChange={onChangeHandler}/>Subcribe
              
              <br/><br/>
            <button>Submit</button>
          </form>
          <h2>{JSON.stringify(fromdata)}</h2>


          
        </>
    )
}
export default Reg;