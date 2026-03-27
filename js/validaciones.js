
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [
    { nombre: "Administrador", correo: "admin@pa.cl", pass: "Admin123!", rol: "admin" }
];

document.getElementById("formLogin")?.addEventListener("submit", e=>{
    e.preventDefault();
    let email=loginEmail.value; let pass=loginPass.value;
    let u=usuarios.find(x=>x.correo===email && x.pass===pass);
    if(!u) return alert("Credenciales incorrectas");
    localStorage.setItem("sesion", JSON.stringify(u));
    location.href = u.rol==="admin"?"admin-panel.html":"home.html";
});

document.getElementById("formRegistro")?.addEventListener("submit", e=>{
    e.preventDefault();
    usuarios.push({nombre:nombre.value, correo:correo.value, pass:pass.value, rol:"usuario"});
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    alert("¡Registro exitoso!");
    location.href="index.html";
});

let sesion = JSON.parse(localStorage.getItem("sesion"));
if(sesion && sesion.rol==="admin"){
    document.getElementById("adminLink")?.classList.remove("d-none");
}

function logout(){ localStorage.removeItem("sesion"); }
