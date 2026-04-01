import dotenv from "dotenv";
import {createServer} from "node:http";
import { createApplication } from "./app";

dotenv.config();

async function main() {
    try {
        const server = createServer(createApplication())
        const PORT: number = Number(process.env.PORT) || 4000

        server.listen(PORT , () => {
            console.log(`Http server is running on PORT ${PORT}`);
        })
    } catch (error) {
        console.log("error statring the http server");
        throw error
    }
}

main()

