const loginBtn = document.getElementById("login-btn");
const resResult = document.getElementById("res-result");
const signupBtn = document.getElementById("signup-btn");

loginBtn.addEventListener("click", async (e) => {
  try {
    e.preventDefault();

    const data = {
      username: document.getElementById("username").value,
      password: document.getElementById("password").value,
    };

    const response = await fetch("http://localhost:8000/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json",
      },
    });

    const result = await response.text();
    if (response.status >= 400) {
      resResult.textContent = result;
      resResult.style.color = "red";
    } else {
      resResult.textContent = result;
      resResult.style.color = "green";
    }
  } catch (err) {
    console.log(err);
  }
});

signupBtn.addEventListener("click", () => {
  location.href = "http://localhost:8000/auth/signup";
});
