import { initGraph } from "./ai/graph/graph.js";
import { getApiKey, getSettingsfile, saveApiKey } from "./utils/file.util.js"
import rl from "./utils/readline.js";

const main = async () => {
    const settings = await getSettingsfile();
    
    if(!settings.apiKey){
        const apiKey = await rl.question("Please enter your api key : ");
        await saveApiKey(apiKey);
    }

    const response = await getApiKey();

    if(response.error){
        console.log("Invalid OR expried api key");

        const apiKey = await rl.question("Please enter your api key : ");
        await saveApiKey(apiKey);
        return main()

    }

    // console.log(response);

    await initGraph();

    rl.close();
}

export default main;