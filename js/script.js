(function() {
    let expGlobal = 0;
    let hpGlobal = 0;
    let nivel = 1;
    let imagen = "";
    let nombreJugador = "";

    let registros = []

    document.addEventListener("DOMContentLoaded", ()=> {
        verificarNombre();

        //traer los registros
        registros = JSON.parse(localStorage.getItem("registros")) || [];
        console.log(registros)

        //traer las exp y hp
        expGlobal = Number(localStorage.getItem("expJugador")) || 0;
        expNext = Number(localStorage.getItem("expNext")) || 100;

        hpGlobal = Number(localStorage.getItem("hpJugador")) || 10;
        hpTotal = Number(localStorage.getItem("hpTotalJugador")) || 10;

        nivel = Number(localStorage.getItem("nivelJugador")) || 1;
        imagen = localStorage.getItem("imagenJugador") || "img/nivel1.jpeg";
        nombreJugador = localStorage.getItem("nombreGuerrero") || "Guerrero";


        //llenar con estos datos a el DOM
        llenarDatos(expGlobal, expNext, hpGlobal, hpTotal, nivel, imagen, nombreJugador); 
        console.log(`${expGlobal} ${hpGlobal} ${nivel} ${imagen} ${nombreJugador}`)
    })

    //llenar los datos en el DOM
    function llenarDatos (exp, expN, hp, hpT, nv, img, name) {
        document.getElementById("nombre-guerrero").textContent = name;
        document.getElementById("imagen-guerrero").src = img;
        document.getElementById("nivel").textContent = `Nivel: ${nv}`;

        const hpLleno = `${(hp/hpT)*100}%`;
        document.getElementById("barra-llena-hp").style.width = hpLleno;
        document.getElementById("texto-hp").textContent = `HP: ${hp}/${hpT}`

        const expLleno = `${(exp/expN)*100}%`;
        document.getElementById("barra-llena-xp").style.width = expLleno;
        document.getElementById("texto-xp").textContent = `XP: ${exp}/${expN}`
        
    }
    
    //funcion que llena unicamente el exp
    // function actualizarExp (exp, expN) {
    //     const expLleno = `${(exp/expN)*100}%`;
    //     document.getElementById("barra-llena-xp").style.width = expLleno;
    //     document.getElementById("texto-xp").textContent = `XP: ${exp}/${expN}`
    // }

    // //funcion que actualiza el hp del jugador
    function actualizarHp (hp, hpT) {
        console.log("se ejecuta actualizar hp")
        if (hp <= 0) {
            alert("Moriste bro, te quedaste sin vida, ahora inicia de nuevo");
            localStorage.clear();
            window.location.reload();
        } else {
            const hpLleno = `${(hp/hpT)*100}%`;
            console.log(`${hp} ${hpT} ${hpLleno}`)
            document.getElementById("barra-llena-hp").style.width = hpLleno;
            document.getElementById("texto-hp").textContent = `XP: ${hp}/${hpT}`

            hpGlobal = hp;
            localStorage.setItem("hpJugador", hp);
        }
    }

    // function actualizarImagen (img) {
    //     document.getElementById("imagen-guerrero").src = img;

    // }

    //que pregunte al cargar si ya tiene nombre definido, si si, no muestra la pestaña de nombre
    function verificarNombre () {
        if(localStorage.getItem("nombreGuerrero")) {
            const cajaNombreDelGuerrero = document.getElementById("caja-nombre-guerrero");
            cajaNombreDelGuerrero.style.display = "none";
        }
    }

    // leer el nombre del guerrero y guardarlo en la base de datos
    const formularioNombre = document.getElementById("form-nombre-guerrero");
    formularioNombre.addEventListener("submit", (e)=> {
        e.preventDefault();

        const datos = new FormData(formularioNombre);
        const nombreGuerrero = datos.get("nombre");
        console.log(nombreGuerrero);

        localStorage.setItem("nombreGuerrero", nombreGuerrero);
        console.log(localStorage.getItem("nombreGuerrero"));

        window.location.reload();
    })

    //registro de actividad
    const formularioRegistroActividad = document.getElementById("formulario-registro-xp");
    formularioRegistroActividad.addEventListener("submit", (e)=> {
        e.preventDefault();

        const datos = new FormData(formularioRegistroActividad);
        const tiempo = datos.get("tiempo");
        const utilidad = Number(datos.get("utilidad"));
        const descripcion = datos.get("descripcion") || "hoy me siento productivo";
        const tipo = "avance"
        const fecha = new Date().toLocaleString();

        const expGenerada = tiempo*utilidad

        crearRegistro(tiempo, utilidad, descripcion, tipo, fecha)
        subirExp(expGenerada);

        formularioRegistroActividad.reset();

    })

    //funcion que crea los registros
    function crearRegistro (t, util, desc, type, f) {
        const miRegistro = {
            "tipo" : type,
            "tiempo" : t,
            "utilidad": util,
            "descripcion": desc,
            "fecha": f
        }

        registros.push(miRegistro);
        localStorage.setItem("registros", JSON.stringify(registros))
        console.log(registros);
    }

    //funcion para la subida de puntos de experiencia
    function subirExp (xp) {
        const nuevaExp = xp + expGlobal;
        if(nuevaExp >= expNext) {
            expGlobal = nuevaExp
            subidaDeNivel()
            console.log("subiste de nivel");

            // actualizarHp(hpGlobal, hpTotal)
            // actualizarImagen(imagen)
        }   else {
            expGlobal = nuevaExp;
            localStorage.setItem("expJugador", expGlobal)
        }
        // actualizarExp(expGlobal, expNext)
        llenarDatos(expGlobal, expNext, hpGlobal, hpTotal, nivel, imagen, nombreJugador)
    }

    // que pasara si sube de nivel
    function subidaDeNivel () {
        hps = [10, 20, 50, 100, 250, 500, 1000, 3000, 10000]
        expss = [100, 200, 500, 1000, 2500, 5000, 10000, 30000, 100000];
        imgss = ["img/nivel1.jpeg", "img/nivel2.jpeg", "img/nivel3.jpeg", "img/nivel4.jpeg", "img/nivel5.jpeg", "img/nivel6.jpeg", "img/nivel7.jpeg", "img/nivel8.jpeg", "img/nivel9.jpeg", "img/nivel10.jpeg"]

        while (expGlobal > expNext) {
            console.expGlobal

            nivel = nivel +1;
            localStorage.setItem("nivelJugador", nivel);

            expGlobal = expGlobal - expNext;
            localStorage.setItem("expJugador", expGlobal);

            expNext = expss[nivel-1]
            localStorage.setItem("expNext", expNext);

            hpGlobal = hps[nivel-1]
            localStorage.setItem("hpJugador", hpGlobal);
            hpTotal = hpGlobal
            localStorage.setItem("hpJugador", hpTotal);

            imagen = imgss[nivel-1];
            localStorage.setItem("imagenJugador", imagen);


            console.log(expGlobal)
        }

    }

    //registro de bajada de hp
    const formularioRegistrohp = document.getElementById("formulario-registro-hp");
    formularioRegistrohp.addEventListener("submit", (e)=> {
        e.preventDefault();

        const datos = new FormData(formularioRegistrohp);
        const tiempo = datos.get("tiempo");
        const utilidad = Number(datos.get("utilidad"));
        const descripcion = datos.get("descripcion") || "he fallado con mi entrenamiento";
        const tipo = "herida";
        const fecha = new Date().toLocaleString();

        const dano = (tiempo*utilidad)/10
        const hpRestante = hpGlobal - dano;

        actualizarHp(hpRestante, hpGlobal);
        crearRegistro(tiempo, utilidad, descripcion, tipo, fecha);

        formularioRegistrohp.reset();

    })
    



})()