function login(email, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {

      const correctEmail = "admin@gmail.com";
      const correctPass = "1234";

      if (email === correctEmail && password === correctPass) {
        resolve("Login exitoso ✅");
      } else {
        reject("Credenciales incorrectas ❌");
      }

    }, 2000);
  });
}

async function startLogin() {
  const output = document.getElementById("output");

  
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  
  if (email === "" || password === "") {
    output.innerHTML = "Completa todos los campos ⚠️";
    return;
  }

  try {
    output.innerHTML = "Verificando... ⏳";

    const result = await login(email, password);

    output.innerHTML = result;

  } catch (error) {
    output.innerHTML = error;
  }
}