function mostrarSeccion(id) {
    document.querySelectorAll('.seccion').forEach(sec => {
        sec.classList.add('oculto');
    });
    document.getElementById(id).classList.remove('oculto');
}
