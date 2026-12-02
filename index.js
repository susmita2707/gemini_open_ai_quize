import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import readline from 'node:readline/promises'

dotenv.config()

const ai = new GoogleGenAI({
    apiKey : process.env.GEMINI_API_KEY
});

const rl = readline.createInterface({
    input : process.stdin,
    output : process.stdout    
});

console.log("=================================")
console.log("           MY AI CHATBOT")
console.log("=================================")
console.log("Type exit to stop .\n")

async function chat() {

while(true){

    const question = await rl.question("Enter a topic: "); 


    if(question.toLowerCase()=== "exit"){
        console.log("Bot : Good Bye!");
        break;
    }

const interaction = await ai.interactions.create({
  model: "gemini-3.1-flash-lite",        
  input:  `create a 5 multiple choice question  on the topic ${question} each question should have 4 option like A,B,C,D at the last it should have each questions with correct answer`
});

console.log("Bot : " ,interaction.output_text);
}
rl.close()
}
chat();