import fs from "fs";

export function RegisterUser(req, res)
{
    console.log(req.body);
    if(!req.body) {
        res.status(400).json({"message": "Erreur : Aucune données"});
        return;
    }
    let username = req.body.username;
    let password = req.body.password;

    let filePath = "../data/users.json";
    const raw = fs.readFileSync(filePath,'utf-8');
    let data = JSON.parse(raw);
    const idToAdd = data.length + 1;

    const content = {
        id: idToAdd,
        username: username,
        password: password,
        collection: []
    }
    data.push(content);

    fs.writeFile("../data/users.json", JSON.stringify(data) , err =>{
        if(err){
            console.error(err);
        }else{
            res.json({"message": "OK"});
        }
    })
}

export function LoginUser(req, res)
{
    console.log(req.body);
    if(!req.body){
        res.status(400).json({"message": "Erreur : Aucune données"});
        return;
    }
    let username = req.body.username;
    let password = req.body.password;
    if (!username || !password){
        res.status(400).json({"message": "Erreur : User or password missing"})
        return;
    }
    let filePath = "../data/users.json";
    let data = JSON.parse(fs.readFileSync(filePath,'utf-8'));
    let resp = {}

    const user = data.find(user => user.username === username);
    if (!user || user.password !== password){
        res.status(400).json({"message": "Erreur : User or Password incorrect"})
    }
    const token = crypto.randomUUID()
    if (!Array.isArray(user.tokens)) {
        user.tokens = [];
    }
    user.tokens.push(token);

    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

    return res.json({
        message: "Authentification réussie",
        data: {
            token
        }
    });
}

export function getUser (req, res){
    if(!req.body) {
        res.status(400).json({"message": "Erreur : Aucune données"});
        return;
    }
    let filePath = "../data/users.json";
    let data = JSON.parse(fs.readFileSync(filePath,'utf-8'));
    let token = req.body.token;
    const user = data.find(u => Array.isArray(u.tokens) && u.tokens.includes(token));
    console.log(user);
    if (user) {
        return res.json({
            message: "voici le user ma boooy",
            data: {
                id: user.id,
                username: user.username,
                password: user.password,
                collection: user.collection ?? [],
                token
            }
        })
    }else{
        res.status(400).json({"message": "Erreur : Token incorrect"})
    }
}
export function updateUser (req, res){
    if(!req.body) {
        res.status(400).json({"message": "Erreur : Aucune données"});
        return;
    }
    let filePath = "../data/users.json";
    let data = JSON.parse(fs.readFileSync(filePath,'utf-8'));
    let token = req.body.token;
    let newUsername = req.body.username;

    const user = data.find(u => Array.isArray(u.tokens) && u.tokens.includes(token));
    if (!user) {
        res.status(400).json({"message": "Erreur : Token incorrect"})
    }else{


        res.status(200).json({"message": "OK"});
    }
}