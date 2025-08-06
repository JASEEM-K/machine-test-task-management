export const getEnv = (envname: string) => {
    try {
        const env = process.env[envname];
        if (!env) {
            console.log(`${env} is not specified in .env file`);
            throw new Error();
        }
        return env;
    } catch (error) {
        process.exit(1);
    }
};

export const PORT = getEnv("PORT");
export const MONGO_URI = getEnv("MONGO_URI");
export const FRONTEND_URL = getEnv("FRONTEND_URL");
