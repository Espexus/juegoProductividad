(function() {

    const contenedor = document.getElementById("registros");

    document.addEventListener("DOMContentLoaded", () => {
        const registros = cargarRegistros();
        console.log(registros);

        colocarRegistros(registros);
    })

    //funcion que carga nuestros registros
    function cargarRegistros (){
        return JSON.parse(localStorage.getItem("registros"));
    }

    //funcion para colocar mis registros en el DOM
    function colocarRegistros (rgs) {
        rgs.forEach(rg => {
            const registro = document.createElement("div");
            registro.className = `registro ${rg.tipo}`

            registro.innerHTML = `
                <div class="registro-fecha">${rg.fecha}</div>

                <div class="registro-detalles">
                    <div class="registro-dato">Tiempo: ${rg.tiempo}</div>
                    <div class="registro-dato">Utilidad: ${rg.utilidad}</div>
                </div>

                <div class="registro-descripcion">${rg.descripcion}</div>`;

            contenedor.prepend(registro)
        });
    }


})()