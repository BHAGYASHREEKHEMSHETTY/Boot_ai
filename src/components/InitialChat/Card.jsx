import {Box,IconButton,Stack,Typography} from "@mui/material";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
export default function Card({heading,handleClick,subtext}){
    return(
        <Stack
          direction={"row"}
          alignItems={"center"}
          justifyContent={"space-between"}
          spacing={1}
          bgcolor={"primary.light"}
          p={{xs:1.2,md:3}}
          borderRadius={1}
          boxShadow={"0 0 12px rgba(0,0,0,0.1)"}
          sx={{
            "&:hover .MuiIconButton-root":{
                opacity:1
            },
            cursor:"pointer",
            "&:hover": {
                bgcolor:"primary.bglight"
            },
            transition:"background 200ms ease"
          }}
          onClick={()=>handleClick(heading)}
        >
          <Box>
            <Typography
              variant="heading"
              fontSize={{xs:14,md:20}}
              fontWeight={700}
            >
                {heading}
            </Typography>
            <Typography
              fontSize={{xs:10,md:16}}
              color={"text.secondary"}
            >
                {subtext}
            </Typography>
          </Box>
          <IconButton size="small" sx={{opacity:0, bgcolor:"primary.bglight", transition:"opacity 400ms ease"}}>
            <ArrowUpwardIcon fontSize="inherit" />
          </IconButton>
        </Stack>
    )
}