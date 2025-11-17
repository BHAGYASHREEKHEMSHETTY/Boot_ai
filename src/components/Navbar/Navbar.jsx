import {Stack,IconButton,Typography,useMediaQuery} from "@mui/material";
import {Link,useOutletContext} from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import {useContext} from "react";
import {ThemeContext} from "../../theme/ThemeContext";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
export default function Navbar(){
    const {handleMobileMenu}=useOutletContext();
    const {mode,setMode}=useContext(ThemeContext);
    const isMobile=useMediaQuery("(max-width:800px")
    return(
        <Stack
          component={"header"}
          alignItems={"center"}
          direction={"row"}
          justifyContent={"space-between"}
          p={{xs:2,md:3}}
        >
            <Stack
              alignItems={"center"}
              direction={"row"}
              spacing={2}
            >
                {isMobile && (
                    <MenuIcon
                      onClick={()=>handleMobileMenu(prev=>!prev)}
                    />
                )}
                <Link to={"/"} style={{textDecoration:"none"}}>
                <Typography component={"h1"} variant="h1">
                    Bot AI
                </Typography>
                </Link>
            </Stack>
            <Stack
              alignItems={"center"}
              direction={"row"}
              spacing={0.2}
            >
                <Typography fontSize={10} textTransform={"capitalize"}>{mode}</Typography>
                <IconButton onClick={()=>
                    setMode(prev=>{
                        if(prev=="light"){
                            return "dark"
                        } else {
                            return "light"
                        }
                    })
                }
                >
                    {mode=="light"
                      ? (
                          <Brightness4Icon />
                      )
                      :(
                          <Brightness7Icon />
                      )
                    }
                </IconButton>
            </Stack>
        </Stack>
    )
}