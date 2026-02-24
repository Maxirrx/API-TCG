import express from "express";
import * as users from "../module/users.js";

const app = express();
const port = 3000;
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.send("Hello World!");
});
app.post("/register", users.RegisterUser);
app.post("/login", users.LoginUser);
app.get("/user", users.getUser);
app.patch("/user", users.updateUser);

app.listen(port, () => {
    console.log(`Example app listening on port ${port}!`);
});


