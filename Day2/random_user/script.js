const api_url = 'https://randomuser.me/api';
async function getUser(){
    const response = await fetch(api_url);
    const data = await response.json();
    console.log(data.results);

    let user = data.results[0];
    let { title, first, last } = user.name;
    let {gender, email, phone} = user;

    let image = user.picture.large;
    let age = user.dob.age;

    let { city, state, country } = user.location;

    let fullName = title + ". "+first + " " + last;

    // set the values here
    let uname = document.getElementById("uname");
    uname.textContent = `${fullName}`

    let emailId = document.getElementById("emailId");
    emailId.textContent= `${email}`;

    let profilePic = document.getElementById("profilePic");
    profilePic.innerHTML = `<img class="profile-picture" src="${image}" alt="profile-picture">`

    let location = document.getElementById("location");
    location.textContent = `Location: ${city}, ${state} ,${country}`

}
// getUser();