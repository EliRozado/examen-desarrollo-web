function activarDarkmode(){
    document.body.classList.add("darkmode");
    localStorage.setItem("darkmode", "active");
}

function desactivarDarkmode(){
    document.body.classList.remove("darkmode");
    localStorage.setItem("darkmode", "disabled")
}


document.addEventListener("DOMContentLoaded", function(){
    const botonTema = document.getElementById("tema");
    let darkmode = localStorage.getItem("darkmode");


    if(darkmode === "active"){
        activarDarkmode()
    }

    botonTema.addEventListener("click", function(e){
        e.preventDefault();

        let darkmode = localStorage.getItem("darkmode");

        if(darkmode !== "active"){
            activarDarkmode()
        }else{
            desactivarDarkmode()
        }

    })

    const formulario = document.getElementById("formulario");

    formulario.addEventListener("submit", function(e){
        e.preventDefault()
    })
})

