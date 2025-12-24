const loginBtn = document.querySelector(".btn");
const agreeCheckbox = document.getElementById("agree");

loginBtn.addEventListener("click", async (e) => {
    e.preventDefault();

    const username = document.querySelector('input[name="username"]').value;
    const password = document.querySelector('input[name="passwords"]').value;
 
    if (!agreeCheckbox.checked) {
        alert("Please agree to the terms");
        return;
    }

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                password
            })
        });

        const data = await response.json();
        console.log("Login Success:", data);

        alert("Login successful!");
    } catch (error) {
        console.error("Login Error:", error);
        alert("Login failed");
    }
});
