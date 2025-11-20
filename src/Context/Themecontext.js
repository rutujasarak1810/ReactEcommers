const { createContext, useState } = require("react");



export const Themecontext = createContext();

const ThemeProvider =(props)=>{

    const[theme,setTheme]= useState('light');
    return(
        <Themecontext.Provider value={{theme,setTheme}}>
            {props.children}
        </Themecontext.Provider>
    )
    
}
export default ThemeProvider;


// #2daf35ff
// #af4c7cff

// #503f7cff
// #822727ff