const signupBtn = document.querySelector(".btn");
const agreeCheckbox = document.getElementById("agree");

signupBtn.addEventListener("click", async (e) => {
    e.preventDefault();

    const username = document.querySelector('input[name="username"]').value;
    const email = document.querySelector('input[name="email"]').value;
    const password = document.querySelector('input[name="passwords"]').value;
    const confirmPassword = document.querySelector('input[placeholder="confirm password"]').value;

    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }

    if (!agreeCheckbox.checked) {
        alert("Please agree to the terms");
        return;
    }

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                email,
                password
            })
        });

        const data = await response.json();
        console.log("Signup Success:", data);

        alert("Signup successful!");
    } catch (error) {
        console.error("Signup Error:", error);
        alert("Signup failed");
    }
});