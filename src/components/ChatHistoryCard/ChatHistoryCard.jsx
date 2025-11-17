import {Box,Stack,Typography} from "@mui/material";
import ChattingCard from "../ChattingCard/ChattingCard";
import {format,isEqual,add,startOfDay} from "date-fns";
export default function ChatHistoryCard({details}){
    const formatDate=(date)=>{
        const today=startOfDay(new Date())
        if(isEqual(date,today)){
            return `Today's chats`
        } else if(isEqual(today, add(date, {days:1}))){
            return `Yesterday's chats`
        } else {
            return format(date, "do LLL YYYY")
        }
        
    }
    return(
        <Box>
            <Typography mb={2} fontWeight={700}>
                {formatDate(startOfDay(new Date(details.datetime)))}
            </Typography>
            <Stack spacing={{xs:2,md:3}}>
                {details.chat.map((item,index)=>(
                    <ChattingCard details={item} readOnly={true} key={index} />
                ))}
            </Stack>
        </Box>
    )
}