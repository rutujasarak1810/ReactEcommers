import { Themecontext } from "../Context/Themecontext";
import { useContext } from "react";

function Home(){
  const data = useContext(Themecontext);
  console.log(data.theme);
    return(
        <>
          <p>This is Home Component</p>
        </>
    )
}
export default Home;