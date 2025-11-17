import {Stack} from "@mui/material";
import InitialChat from "../../components/InitialChat/InitialChat";
import ChatInput from "../../components/ChatInput/ChatInput";
import ChattingCard from "../../components/ChattingCard/ChattingCard";
import FeedbackModal from "../../components/Feedback/Feedback";
import Navbar from "../../components/Navbar/Navbar";
import data from "../../data/sampleData.json";
import {ThemeContext} from "../../theme/ThemeContext";
import { useEffect,useState,useRef,useContext } from "react";
import {useOutletContext} from "react-router-dom";
export default function Home(){
    const [showModal,setShowModal]=useState(false);
    const [chatId,setChatId]=useState(1);
    const [selectedChatId,setSelectedChatId]=useState(null);
    const [scrollToBottom,setScrollToBottom]=useState(false);
    const {chat,setChat}=useOutletContext();
    const listRef=useRef(null);
    const {mode}=useContext(ThemeContext);
    const generateResponse=(input)=>{
        const response=data.find(item=>input.toLowerCase()==item.question.toLowerCase());
        let answer="Sorry, Did not understand your query!"
        if(response!=undefined){
            answer=response.response
        }
        setChat(prev=>([...prev,
            {
                type:"Human",
                text:input,
                time:new Date(),
                id: chatId
            },
            {
                type:"AI",
                text:answer,
                time:new Date(),
                id: chatId+1
            }
        ]))
        setChatId(prev=>prev+2)
    }
    useEffect(()=>{
        listRef.current?.lastElementChild?.scrollIntoView()
    },[scrollToBottom])

    return(
        <Stack
            height={"100vh"}
            justifyContent={"space-between"}
            sx={{
                "@media (max-width:767px)":{
                    background:mode=="light"?"linear-gradient(#F9FAFA 60% #EDE4FF)":""
                }
            }}
        >
            <Navbar />
            {chat.length==0 && <InitialChat generateResponse={generateResponse} />}
            {chat.length>0 && (
                <Stack
                   flexGrow={0}
                   p={{xs:2,md:3}}
                   spacing={{xs:2,md:3}}
                   height={1}
                   sx={{
                       overflow:"auto",
                       "&::-webkit-scrollbar":{
                        width:"10px",
                       },
                       "&::-webkit-scrollbar-track":{
                        borderRadius:"8px",
                        boxShadow:"inset 0 0 8px rgba(0,0,0,0.1)"
                       },
                       "&::-webkit-scrollbar-thumb":{
                        borderRadius:"8px",
                        background:"rgba(151,133,186,0.4)"
                       }
                   }}
                   ref={listRef}
                >
                  {chat.map((item,index)=>(
                    <ChattingCard
                      details={item}
                      key={index}
                      updateChat={setChat}
                      setSelectedChatId={setSelectedChatId}
                      showFeedbackModal={()=>setShowModal(true)}
                    />
                  ))}
                </Stack>
            )}
            <ChatInput generateResponse={generateResponse} setScroll={setScrollToBottom} chat={chat} clearChat={()=>setChat([])} />
                <FeedbackModal open={showModal} updateChat={setChat} chatId={selectedChatId} handleClose={()=>setShowModal(false)} />
        </Stack>
    )
}