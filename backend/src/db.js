import neo4j from 'neo4j-driver';
import dotenv from 'dotenv';

dotenv.config({path: './.env'});

console.log("URI:", process.env.COGNODB_URI);
console.log("User:", process.env.COGNODB_USERNAME);
console.log("Password:", process.env.COGNODB_PASSWORD ? "Loaded" : "Missing");

const driver = neo4j.driver(
    process.env.COGNODB_URI,
    neo4j.auth.basic(process.env.COGNODB_USERNAME, process.env.COGNODB_PASSWORD)
);

export default driver;
