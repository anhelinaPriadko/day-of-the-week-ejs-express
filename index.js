import express from "express";
import bodyParser from "body-parser";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const port = 3000;
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

function getDayOfTheWeek(){
    var today = new Date();
    return today.getDay();
}

function getMessage(day){
    if(day === 0 || day === 6)
        return "the weekend, it`s time to have fun!";
    else 
        return "a weekday, it`s time to work hard!";
}

app.get("/", (req, res) => {
    var message = getMessage(getDayOfTheWeek());

    res.render(__dirname + "/views/index.ejs", { message: message });
});

app.listen(port, () => { });
