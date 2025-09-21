const signupBtn = document.getElementById("signup-button");

const firstname = document.getElementById("firstname");
const lastname = document.getElementById("lastname");
const username = document.getElementById("username");
const password = document.getElementById("password");
const gender = document.getElementById("gender");

signupBtn.addEventListener("click", async (event) => {
  const data = {
    firstname: firstname.value,
    lastname: lastname.value,
    username: username.value,
    password: password.value,
    gender: gender.value,
  };

  const response = await fetch("http://localhost:8000/auth/signup", {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  });
});
