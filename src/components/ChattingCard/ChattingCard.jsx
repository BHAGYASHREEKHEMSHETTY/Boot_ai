import {Box,Stack,IconButton,Rating,Typography} from "@mui/material";
import ThumbUpOffAltIcon from "@mui/icons-material/ThumbUpOffAlt";
import ThumbDownOffAltIcon from "@mui/icons-material/ThumbDownOffAlt";
import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
import ai from "../../assets/bot.png";
import human from "../../assets/person.png";
import {format} from "date-fns";
import { useEffect,useState } from "react";
export default function ChattingCard({details,showFeedbackModal,updateChat,setSelectedChatId,readOnly=false}){
    const [isRating,setIsRating]=useState(false)
    const [rating,setRating]=useState(0)
    useEffect(()=>{
        if(isRating){
            updateChat(prev=>(
                prev.map(item=>{
                    if(item.id==details.id){
                        return {...item, rating:rating || 0}
                    } else {
                        return {...item}
                    }
                })
            ))
        }
    },[rating])
    return(
        <Stack
          borderRadius={1}
          spacing={{xs:1,md:3}}
          p={{xs:1,md:2}}
          boxShadow={"0 0 4px rgba(0,0,0,0.1)"}
          direction={"row"}
          bgcolor={readOnly ? "primary.main":"primary.light"}
          sx={{
            "&:hover .feedback-btns":{
                opacity:1,
                visibility:"visible"
            }
          }}
        >
            <Box
               component={"img"}
               src={details.type=="AI"?ai:human}
               borderRadius={"50%"}
               flexShrink={0}
               sx={{objectFit:"cover"}}
               height={{xs:30,md:68}}
               width={{xs:30,md:68}}
            />
            <Box>
                <Typography
                  variant="heading"
                  fontSize={{xs:14,md:16}}
                  fontWeight={700}
                >
                    {details.type=="AI" ? "Soul AI":"You"}
                </Typography>
                <Typography fontSize={{xs:12,md:16}}>{details.text}</Typography>
                <Stack
                  direction={"row"}
                  alignItems={"center"}
                  mt={1}
                  gap={2}
                >
                    <Typography
                      color={"text.secondary"}
                      fontSize={{xs:8,md:12}}
                    >
                        {format(details.time, "hh:mm a")}
                    </Typography>
                    {(details.type=="AI" && !readOnly) &&(
                        <Stack
                          direction={"row"}
                          className="feedback-btns"
                          sx={{opacity:{xs:1,md:0},transition:"opacity 400ms ease"}}
                          visibility={{xs:"visible",md:"hidden"}}
                        >
                            <IconButton size="small" onClick={()=>setIsRating(prev=>!prev)}>
                                {!isRating && <ThumbUpOffAltIcon fontSize="inherit" />}
                                {!isRating && <ThumbUpAltIcon fontSize="inherit" />}
                            </IconButton>
                            <IconButton
                             size="small"
                             onClick={()=>{
                                setSelectedChatId(details.id)
                                showFeedbackModal()
                             }}
                            >
                                <ThumbDownOffAltIcon fontSize="inherit" />
                            </IconButton>
                        </Stack>
                    )}
                </Stack>
                {((isRating || details.rating>0) && details.type=="AI") && (
                    <Box pt={{xs:1,md:2}}>
                        <Typography
                          component={"legend"}
                          mb={.5}
                          fontSize={{xs:10,md:12}}
                        >
                            {readOnly ? "rating:" : "Rate this response:"}
                        </Typography>
                        <Rating
                          name="simple-controlled"
                          value={details.rating>0 ? details.rating : rating}
                          onChange={(event,newValue)=>{
                            setRating(newValue)
                          }}
                          sx={{width:"auto"}}
                          readOnly={readOnly}
                        />
                    </Box>
                )}
                {details.feedback && (
                    <Typography
                       pt={1}
                       fontSize={{xs:10,md:16}}
                    >
                        <Box component={"span"} fontWeight={600}>
                            Feedback:
                        </Box>
                        <Box component={"span"}>
                            {` ${details.feedback}`}
                        </Box>
                    </Typography>
                )}
            </Box>
        </Stack>
    )
}