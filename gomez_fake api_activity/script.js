const tableBody = document.getElementById("tableBody");


const myData = {
    id: 0,
    firstName: "Jea",
    lastName: "Gomez",
    username: "jeagomez",
    email: "jea.gomez@nmsc.edu.ph",
    zipcode: "2023-005786"
};
function addRow(user) {
    const row = `
        <tr>
            <td>${user.id}</td>
            <td>${user.firstName}</td>
            <td>${user.lastName}</td>
            <td>${user.username}</td>
            <td>${user.email}</td>
            <td>${user.zipcode}</td>
        </tr>
    `;
    tableBody.innerHTML += row;
}

addRow(myData);

fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => {
        data.forEach(user => {
            const nameParts = user.name.split(" ");

            const formattedUser = {
                id: user.id,
                firstName: nameParts[0],
                lastName: nameParts[1] || "",
                username: user.username,
                email: user.email,
                zipcode: user.address.zipcode
            };

            addRow(formattedUser);
        });
    })
    .catch(error => console.log(error));