const Api_Url = "http://localhost:3000/User";
const RegisterForm = document.querySelector("#RegisterForm");

if (RegisterForm) {
  RegisterForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    // ✅ Get actual input values
    const username = document.querySelector("#username").value.trim();
    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value.trim();

    if (!username || !email || !password) {
      alert("All fields are required!");
      return;
    }

    const result = await fetch(`${Api_Url}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password }), // ✅ now correct
    });

    const registerData = await result.json();

    if (result.ok) {
      alert("Registration successful! Now login.");
      window.location.href = "login.html";
    } else {
      alert(registerData.message || "Registration failed");
    }
  });
}


if (LoginForm) {
  LoginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const loginusername = document.querySelector("#loginusername").value;
    const loginpassword = document.querySelector("#loginpassword").value;

    const res = await fetch(`${Api_Url}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: loginusername, password: loginpassword }),
    });

    const loginData = await res.json();

    if (res.ok) {
      // ✅ Store token
      localStorage.setItem("token", loginData.Token);
      alert("Login successful!");
      window.location.href = "/public/index.html";
    } else {
      alert(loginData.message || "Login Failed");
    }
  });
}





// if(LoginForm){
//         LoginForm.addEventListener("submit",async(e)=>{
//         e.preventDefault()
//           const loginusername = document.querySelector("#loginusername")
//          const loginpassword = document.querySelector("#loginpassword")
//             const res = await fetch(`${Api_Url}/login`,{
//             method:"post",
//             headers:{"Content-Type":"application/json"},
//             body:JSON.stringify({username,password}),
//         })
//         const loginData = await result.json()
//         if(res.ok){
//             localStorage.setItem("token",data.Token)
//             window.location.href = "indx.html"
//         }
//         else{

//             alert(loginData.message || "Login Falied")
 
//         }

//     })
// }

