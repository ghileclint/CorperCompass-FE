// import API_BASE_URL from "./api";

// export async function loginUser(email, password) {
//   const res = await fetch(`${API_BASE_URL}/auth/login`, {
//     method: "POST",
//     header: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({
//       email,
//       password,
//     }),
//   });

//   const data = await res.json();

//   if (!res.ok) {
//     throw new Error(data.message || "Login failed");
//   }

//   return data;
// }

const postData = {
  id: crypto.randomUUID(),
  email: "corpercompass@example.com",
  password: "password1234",
};

// function login(postData) {
//   const email = "corpercompass@example.com";
//   const password = "password1234";
//   try {
//     if (email !== postData.email || password !== postData.password) {
//       throw new Error("Incorrect email or password");
//     }
//     return `${postData.email} && ${postData.password}`;
//   } catch (err) {
//     console.log(err.message);
//     return err.message;
//   }
// }

// function loginUser(postData) {
//   const data = new Promise(function (resolve, reject) {
//     const user = {
//       id: crypto.randomUUID(),
//       email: "corpercompass@example.com",
//       password: "password1234",
//     };

//     resolve(user);
//   })
//     .then((data) => {
//       console.log(data);
//       if (
//         user.email !== postData.email ||
//         user.password !== postData.password
//       ) {
//         reject(new Error("Incorrect email or password"));
//       }
//     })
//     .catch((err) => {
//       return err.message;
//     });

//   return data;
// }

const demoUser = {
  id: 123,
  name: "Corper Compass User",
  email: "michaelclinton815@gmail.com",
  password: "1234",
};

export function login(postData) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const { email, password } = postData;

      if (
        demoUser.email !== email.trim().toLowerCase() ||
        demoUser.password !== password
      ) {
        reject(new Error("Incorrect email or password"));
        return;
      }

      const { password: _, ...userData } = demoUser;

      resolve({
        user: userData,
        token: "demo-access-token",
      });
    }, 1000);
  });
}

export function getCurrentUser() {
  const token = localStorage.getItem("token");

  if (token !== "demo-access-token") {
    return null;
  }

  const { password, ...userData } = demoUser;

  return userData;
}
