const express=require("express");
const app=express();
const port=process.env.PORT||3000;
app.use(express.json());
app.use(express.static("frontend"));
app.listen(port,function(){
    console.log("Server is running on : http://localhost:"+port)
})
var user = [{
    "id": 1,
    "name": "John Doe",
    "gender": "Male",
    "image": "john.png"
}, {
    "id": 2,
    "name": "Jane Doe",
    "gender": "Female",
    "image": "jane.png"
}]
var nextId = 3;
function findIndex(id) {
    for (var i = 0; i < user.length; i++) {
        if (user[i].id === id) {
            return i;
        }
    }
    return -1;
}
app.get("/api/users", function (req, res) {
    return res.status(200).json(user);
})
app.get("/api/users/randomuser", function(req, res) {
    if (user.length === 0) {
        return res.status(404).json({
            "message": "No users found"
        })
    }
    var randomIndex = Math.floor(Math.random() * user.length);
    return res.json(user[randomIndex]);
})
app.get("/api/users/:id", function(req, res) {
    var id = Number(req.params.id);
    var index = findIndex(id);
    if (index === -1) {
        return res.status(404).json({
            "message": "User Not Found with id " + id
        })
    }
    return res.json(user[index]);
})
app.post("/api/users", function(req, res) {
    if (!req.body.name || !req.body.gender) {
        return res.status(400).json({
            "message": "Name and Gender are mandatory to create a new user"
        })
    }
    var newUser = {
        "id": nextId++,
        "name": req.body.name,
        "gender": req.body.gender,
        "image": req.body.image
    }
    user.push(newUser);
    return res.status(201).json({
        "message": "User created successfully",

        "createduser": newUser
    })
})
app.patch("/api/users/:id", function(req, res) {
    var id = Number(req.params.id);
    var index = findIndex(id);
    if (index === -1) {
        return res.status(404).json({
            "message": "User Not Found with id " + id
        })
    }
    if (req.body.name) {
        user[index].name = req.body.name;
    }
    if (req.body.gender) {
        user[index].gender = req.body.gender;
    }
    if (req.body.image) {
        user[index].image = req.body.image;
    }
    return res.json({
        "message": "User updated successfully",
        "Updated user": user[index]
    })
})
app.delete("/api/users/:id", function(req, res) {
    var id = Number(req.params.id);
    var index = findIndex(id);
    if (index === -1) {
        return res.status(404).json({
            "message": "User Not Found with id " + id
        })
    }
    user.splice(index, 1);
    return res.json({
        "message": "User deleted successfully"
    })
})

app.listen(port, function() {
    console.log("Server is running on : http://localhost:" + port);
})