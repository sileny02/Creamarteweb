// Validación sencilla del formulario de contacto
var form = document.getElementById('form-contacto');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var nombre = form.nombre.value.trim();
    var correo = form.correo.value.trim();
    var mensaje = form.mensaje.value.trim();
    var ok = true;

    form.querySelectorAll('.error').forEach(function (x) { x.style.display = 'none'; });

    if (nombre.length < 2) { document.getElementById('e-nombre').style.display = 'block'; ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) { document.getElementById('e-correo').style.display = 'block'; ok = false; }
    if (mensaje.length < 5) { document.getElementById('e-mensaje').style.display = 'block'; ok = false; }
    if (!ok) return;

    var cuerpo = 'Nombre: ' + nombre + '\nCorreo: ' + correo + '\n\n' + mensaje;
    window.location.href = 'mailto:creamarte7@gmail.com?subject=' +
      encodeURIComponent('Mensaje desde la página de Creamarte') +
      '&body=' + encodeURIComponent(cuerpo);
    document.getElementById('gracias').style.display = 'block';
  });
}
