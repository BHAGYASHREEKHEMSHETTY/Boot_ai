import { Typography,Box,Button,Stack,useMediaQuery } from "@mui/material";
import AddCommentIcon from "@mui/icons-material/AddComment";
import CloseIcon from "@mui/icons-material/Close";
import {Link} from "react-router-dom";
import {useContext} from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import icon from "../../assets/newchat.png";
export default function Sidebar({setChat,closeMenu}){
    const {mode,setMode}=useContext(ThemeContext)
    const isMobile=useMediaQuery("(max-width:800px)")
    const handleMode=()=>{
        setMode(prev=>prev==="light"?"dark":"light")
    }
    return(
        <Box>
            {isMobile && (
                <Button
                  endIcon={<CloseIcon />}
                  onClick={closeMenu}
                  sx={{
                    width:1,
                    justifyContent:"flex-end",
                    color:mode==="light"?"primary.dark":"text.primary"
                  }}
                >
                    Close
                </Button>
            )}
            <Link to={"/"} style={{textDecoration:"none"}}>
            <Stack 
              onClick={()=>{
                setChat([])
                closeMenu()
              }}
              sx={{
                bgcolor:"primary.main",
                "&:hover":{
                    bgcolor:"primary.bg"
                }
              }}direction={"row"}
              alignItems={"center"}
              justifyContent={"space-between"}
              spacing={1}
              px={{xs:2,md:3}}
              py={2}
            >
                <Stack gap={1} alignItems= {"enter"} direction={"row"}>
                    <Box
                      component={"img"}
                      height={42}
                      width={42}
                      flexShrink={0}
                      src={icon}
                      borderRadius={2}
                      boxShadow={4}
                    />
                    <Typography
                      variant={"heading"}
                      fontSize={{xs:16,md:20}}
                      color={"text.primary"} 
                    >
                        New Chat
                    </Typography>
                </Stack>
                <AddCommentIcon sx={{color:"text.primary"}} />
            </Stack>
            </Link>
            <Box p={{xs:2,md:3}}>
                <Link to={"/history"}>
                  <Button 
                    variant="cotained" sx={{width:1}}
                    onClick={closeMenu}
                 >
                    Past Conversations
                 </Button>
                </Link>
            </Box>
        </Box>
    )
}