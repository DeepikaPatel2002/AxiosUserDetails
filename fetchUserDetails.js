
function handleFormSubmit(event) {

    event.preventDefault();
    const UserDetails = {
        username: event.target.username.value,
        email: event.target.email.value,
        phone: event.target.phone.value
    };

    axios.post("https://crudcrud.com/api/5519d12fca344fd6b10665aea264519d/appointmentData",
        UserDetails)
        .then((response) => displayUserOnScreen(response.data))
        .catch((error) => console.log(error));
}

    window.addEventListener("DOMContentLoaded",() => {
        const data = axios.get("https://jsonplaceholder.typicode.com/users/2")
            .then((response) => {
                console.log(response)
                for (var i =0; i < response.data.length; i++){
                    displayUserOnScreen(response.data[i])
                }

            })
            .catch((error) => {
                console.log(error);
            })
        console.log(data);
        })

   

// Do not touch the code below
module.exports = handleFormSubmit;
