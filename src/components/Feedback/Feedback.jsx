import {Box,Stack,Modal,Button,Typography,TextField,IconButton} from "@mui/material";
import FeedbackIcon from "@mui/icons-material/Feedback";
import CloseIcon from "@mui/icons-material/Close";
import {useState} from "react";
export default function FeedbackModal({open,handleClose,chatId,updateChat}){
    const [input,setInput]=useState("")
    const style={
        top:"50%",
        left:"50%",
        width:"95%",
        maxWidth:720,
        borderRadius:"10px",
        p:{xs:2,md:3},
        position:"absolute",
        boxShadow:24,
        transform:"translate(-50%, -50%)",
        bgcolor:"primary.bgtheme"
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        updateChat(prev=>(
            prev.map(item=>{
                if(item.id==chatId){
                    return{...item, feedback: input}
                } else {
                    return{...item}
                }
            })
        ))
        setInput("")
        handleClose()
    }
    return(
        <Modal 
          open={open}
          onClose={handleClose}
        >
            <Box sx={style}>
                <Stack direction={"row"} spacing={2} alignItems={"center"} justifyContent={"space-between"}>
                    <Stack direction={"row"} alignItems={"center"} spacing={{xs:.5,md:2}}>
                        <FeedbackIcon />
                        <Typography variant={"heading"} fontSize={{xs:14,md:18}}>
                            Provide Additional Feedback
                        </Typography>
                    </Stack>
                    <IconButton onClick={handleClose}>
                        <CloseIcon />
                    </IconButton>
                </Stack>
                <Box
                  component="form"
                  pt={3}
                  onSubmit={handleSubmit}
                  sx={{
                    display:"flex",
                    alignItems:"flex-end",
                    gap:"12px",
                    flexDirection:'column',
                  }}
                >
                    <TextField
                      multiline
                      rows={6}
                      value={input}
                      onChange={e=> setInput(e.target.value)}
                      required
                      sx={{width:1}}
                    />
                    <Button
                       variant="contained"
                       type="submit"
                    >
                        Submit
                    </Button>
                </Box>
            </Box>
        </Modal>
    )
}