// Obtener parámetros de la URL
const params = new URLSearchParams(window.location.search);
const codigo = params.get("codigo");

if (codigo && window.location.pathname.includes("estado.html")) {
  fetch("envios.json")
    .then(res => res.json())
    .then(data => {
      const envio = data.find(e => e.codigo === codigo);

      if (envio) {
        document.getElementById("cliente").textContent = envio.nombre + " " + envio.apellido;
        document.getElementById("domicilio").textContent = envio.domicilio;
        document.getElementById("codigoEnvio").textContent = envio.codigo;
        document.getElementById("estado").textContent = envio.estado;
      } else {
        document.getElementById("detalleEnvio").innerHTML = "<p>No se encontró ningún envío con ese código.</p>";
      }
    });
}
