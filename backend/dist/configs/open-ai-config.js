// configs/open-ai-config.ts
import { Configuration, OpenAIApi } from "openai";
export const configureOpenAI = () => {
    const config = new Configuration({
        apiKey: process.env.OPENAI_API_KEY,
    });
    return new OpenAIApi(config);
};
//# sourceMappingURL=open-ai-config.js.map