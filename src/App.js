import {Outlet} from "react-router-dom";
import { useEffect,useState } from "react";
import {ThemeContext} from "./theme/ThemeContext";
import {getThemePallete} from "./theme/ThemePallete";
import {createTheme,ThemeProvider} from "@mui/material/styles";
import Sidebar from "./components/Sidebar/Sidebar";
import * as React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import {Grid} from "@mui/material";
export default function App(){
  const [mode,setMode]=useState(localStorage.getItem("theme")||"light");
  const [chat,setChat]=useState([]);
  const [menuOpen,setMenuOpen]=useState(false);
  const theme=React.useMemo(()=>createTheme(getThemePallete(mode)),[mode]);
  useEffect(()=>{
    localStorage.setItem("theme",mode)
  },[mode])
  return (
    <ThemeContext.Provider value={{mode:mode,setMode:setMode}}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Grid container sx={{background:"linear-gradient(rgba(215,199,244,0.2),rgba(151,133,186,0.2))"}}>
          <Grid 
             sx= {{
              bgcolor:"primary.light",
              "@media(max-width:800px)":{
                transition:"transform 400ms ease",
                transform:menuOpen?"translateX(0)":"translateX(-100%)",
              },
             }}
             md={2.5}
             item xs={12}
             zIndex={{xs:9999,md:1}}
             position={{xs:"fixed",md:"relative"}}
             boxShadow={{xs:menuOpen?10:0,md:0}}
             height={"100vh"}
          >
            <Sidebar setChat={setChat} closeMenu={()=>setMenuOpen(false)} />
          </Grid>
          <Grid item xs={12} md={9.5}>
            <Outlet context={{chat:chat,setChat:setChat,handleMobileMenu:setMenuOpen}} />
          </Grid>
        </Grid>
      </ThemeProvider>
    </ThemeContext.Provider>
    
  );
}