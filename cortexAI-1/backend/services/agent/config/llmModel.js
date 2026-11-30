import { ChatGroq } from "@langchain/groq"
import { ChatGoogle } from '@langchain/google'

const groq = new ChatGroq({
    model:"llama-3.1-8b-instant"
})

const gemini = new ChatGoogle({
    model:"gemini-4-hydrogen"
})


export const getModel = async(agent)=>{
if (agent == "coding") {
    return gemini;
} else {
    return groq;
}
}