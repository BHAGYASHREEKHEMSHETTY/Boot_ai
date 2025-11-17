import {Box,Grid,Stack,Typography} from "@mui/material";
import icon from "../../assets/bot.png";
import Card from "./Card"
export default function InitialChat({generateResponse}){
    const initialData=[
        {
            heading: 'Hi, how are you',
            subtext: 'Get immediate AI generated response'
        },
        {
            heading: 'Hi, what is my location',
            subtext: 'Get immediate AI generated response'
        },
        {
            heading: 'Hi, what is the weather',
            subtext: 'Get immediate AI generated response'
        },
        {
            heading: 'Hi, what is the temperature',
            subtext: 'Get immediate AI generated response'
        },
        
    ]
    return (
        <Stack height={1} p={{xs:2,md:3}} justifyContent={"flex-end"}>
            <Stack 
              alignItems={"center"}
              my={5}
              spacing={2}
            >
                <Typography variant="h2">
                    How Can I Help You Today?
                </Typography>
                <Box
                  component={"img"}
                  boxShadow={4}
                  borderRadius={"50%"}
                  src={icon}
                  height={{xs:42,md:70}}
                  width={{xs:42,md:70}}
                />
            </Stack>
            <Grid container spacing={{x:1,md:3}}>
                {initialData.map(item=>(
                    <Grid item key={item.heading} xs={12} md={6}>
                        <Card heading={item.heading} subtext={item.subtext} handleClick={generateResponse} />
                    </Grid>
                ))}
            </Grid>
        </Stack>
    )
}