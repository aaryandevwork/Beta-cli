import {ChatGroq} from "@langchain/groq"
import { getApiKey } from "../../utils/file.util.js";
import { AIMessage, ToolMessage } from "langchain";
import { upsertFiles, listFiles, readFiles } from "../tools/files.tool.js";
import * as fileTools from '../tools/files.tool.js'
import rl from "../../utils/readline.js";

/**
 * Handles the LLM node logic for the state graph.
 * @param {Object} state - The current state of the graph.
 * @returns {Promise<Object>} - The updated state after processing.
 */

export async function LLMNode(state,content) {
    
    const model = new ChatGroq({
        model : "openai/gpt-oss-120b",
        apiKey : (await getApiKey()).apiKey
    })

    const modelWithTool = model.bindTools([ upsertFiles, listFiles, readFiles]);


   const stream = await modelWithTool.stream(state.messages)

   process.stdout.write("[AI] : ")

   let aiMessage = null;
   for await(const chunk of stream){
    process.stdout.write(chunk.text);
    // console.log(chunk)
    if(!aiMessage) aiMessage = chunk
    else aiMessage = aiMessage.concat(chunk)
   }

   process.stdout.write("\n")

    return {
        messages : [
            ...state.messages,
            aiMessage
        ]
    }
}

// AIMessageChunk {
//   "content": "",
//   "additional_kwargs": {
//     "tool_calls": [
//       {
//         "id": "fc_35ddb453-19b4-44b8-81a5-9222c3818e46",
//         "type": "function",
//         "function": "[Object]",
//         "index": 0
//       }
//     ]
//   },
//   "response_metadata": {
//     "prompt": 0,
//     "completion": 0,
//     "model_provider": "groq"
//   },
//   "tool_calls": [
//     {
//       "name": "upsertFiles",
//       "args": {
//         "files": "[Array]"
//       },
//       "id": "fc_35ddb453-19b4-44b8-81a5-9222c3818e46",
//       "type": "tool_call"
//     }
//   ],
//   "tool_call_chunks": [
//     {
//       "name": "upsertFiles",
//       "args": "{\"files\":[{\"content\":\"\\u003c!DOCTYPE html\\u003e\\n\\u003chtml lang=\\\"en\\\"\\u003e\\n\\u003chead\\u003e\\n    \\u003cmeta charset=\\\"UTF-8\\\"\\u003e\\n    \\u003ctitle\\u003eIndex\\u003c/title\\u003e\\n\\u003c/head\\u003e\\n\\u003cbody\\u003e\\n    \\u003ch1\\u003eHello World\\u003c/h1\\u003e\\n\\u003c/body\\u003e\\n\\u003c/html\\u003e\",\"path\":\"D:\\\\Learning\\\\Cohort\\\\Github Notes by instructor\\\\cohort-3-backend-by-ankur\\\\cohort-3\\\\index.html\"}]}",
//       "id": "fc_35ddb453-19b4-44b8-81a5-9222c3818e46",
//       "index": 0,
//       "type": "tool_call_chunk"
//     }
//   ],
//   "invalid_tool_calls": []
// }


export async function ToolNode(state, config) {
    
    const messages = state.messages
    const lastMessage = state.messages[state.messages.length - 1]
    const toolCalls = lastMessage.tool_calls


    // const toolResults = await Promise.all(toolCalls.map(async toolCall => {

    //     return await fileTools[toolCall.name].invoke(toolCall)
    // }))

    const toolResults = []

    for(const toolCall of toolCalls){

        switch(toolCall.name){
            case "upsertFiles" : 
                process.stdout.write(`[Tool] : Updating/creating files ${JSON.stringify(toolCall.args.files.map(f => f.path).join(", "))}\n`)

                const userInput = await rl.question("Do you want to proceed? (yes/no): ")

                if(userInput.toLowerCase() !== "yes"){
                    process.stdout.write("Aborting file update/Create . \n")

                    toolResults.push(
                        new ToolMessage({
                            content: "User aborted file update/create.",
                            tool_call_id: toolCall.id
                        })
                    );

                    continue;
                }

                const result = await fileTools.upsertFiles.invoke(toolCall);
                toolResults.push(result);
                break;
            
            case "readFiles" :
                process.stdout.write(`[Tool] : Reading files : ${JSON.stringify(toolCall.args.files.map(f => f.path).join(", "))} \n`)
                
                const readResult = await fileTools.readFiles.invoke(toolCall);
                toolResults.push(readResult);
                break;

            case "listFiles":
                process.stdout.write(`[Tool]: Listing files\n`)
                
                const listResult = await fileTools.listFiles.invoke(toolCall)
                toolResults.push(listResult)
                break;

            default:
                process.stdout.write(`[Tool]: Unknown tool ${toolCall.name}\n`)
                break;
        }
    }

    return {
        messages : [
            ...state.messages,
            ...toolResults    
        ]
    }
}