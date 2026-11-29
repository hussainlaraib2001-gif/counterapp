let button = document.getElementById("loadbtn");
button.addEventListener("click", function () {
    fetch("data.json")

        .then(function (response) {
            return response.json()
        })

        .then(function (data) {
            let output = "";
            for (let i = 0; i < data.length; i++) {
                output += `
                <div>
                    <h3>${data[i].name}</h3>
                    <p>Age: ${data[i].age}</p>
                    <p>Course: ${data[i].course}</p>
                </div>
            `;
            }
            document.getElementById("studentData").innerHTML = output;
        });
});


