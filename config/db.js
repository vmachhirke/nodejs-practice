

import dns from "dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import mongoose from "mongoose";


async function main() {
    try {
        await mongoose.connect("mongodb+srv://machhirkevaishnavi74_db_user:92OAbrRRwYOmTNs1@vaishnavi2103.4zmptvk.mongodb.net/?appName=vaishnavi2103/usreloginfrom");

        console.log("Database connected successfully");

    } catch (error) {
        console.log("Database connection failed:", error.message);
    }
}

export default main;
