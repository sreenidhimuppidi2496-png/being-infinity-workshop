var users=[
    {
        "name": "John Doe",
        "gender": "Male",
        "img": "john.png"
    },
    {
        "name": "Jane Doe",
        "gender": "Female",
        "img": "jane.png"
    }
]
    var curId=0;
    function toggleUser(){
        curId = (curId + 1) % users.length;
        var userImg = document.getElementById("user-img");
        var userName = document.getElementById("user-name");
        var userGender = document.getElementById("user-gender");

        userImg.src = users[curId].img;
        userName.innerHTML = users[curId].name;
        userGender.innerHTML = users[curId].gender;
    }

    function randomUser(){
        fetch("https://randomuser.me/api/")
             .then(function(response) {
                 return response.json();
             })
                .then(function(data) {
                    var userImg = document.getElementById("user-img");
                    var userName = document.getElementById("user-name");
                    var userGender = document.getElementById("user-gender");

                    userImg.src=data.results[0].picture.large;
                    userName.innerHTML=data.results[0].name.first + " " + data.results[0].name.last;
                    userGender.innerHTML=data.results[0].gender;
                })
                .catch(function(error) {
                    console.log( error);
                })
            }


