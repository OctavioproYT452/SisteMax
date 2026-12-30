// Cambia aquí el número del bot, los planes o el precio del respaldo.
const NUMERO = '524794979709';
const RESPALDO = 100;
const ACTIVACION = 'Activación con licencia original';
const PLANES = {
  windows: [
    ['Windows-basic', 400, ['Formateo', 'Instalación de Windows']],
    ['Windows-medio', 500, ['Formateo', 'Instalación de Windows', ACTIVACION, 'Instalación de Office']],
    ['Windows-pro', 700, ['Formateo', 'Instalación de Windows', ACTIVACION, 'Instalación de Office', 'Optimización y personalización']]
  ],
  linux: [
    ['Linux-basic', 400, ['Formateo', 'Instalación de Linux (distro a tu elección)']],
    ['Linux-medio', 500, ['Formateo', 'Instalación de Linux', 'Instalación de LibreOffice']],
    ['Linux-pro', 650, ['Formateo', 'Instalación de Linux', 'LibreOffice', 'Personalización de interfaz', 'Instalación de apps']]
  ]
};

const enlace = (mensaje) => `https://wa.me/${NUMERO}` + (mensaje ? `?text=${encodeURIComponent(mensaje)}` : '');
const casilla = document.getElementById('respaldo');

function pintar() {
  const extra = casilla.checked ? RESPALDO : 0;
  for (const [grupo, planes] of Object.entries(PLANES)) {
    document.getElementById(grupo).innerHTML = planes.map(([nombre, precio, incluye]) => {
      const total = precio + extra;
      const mensaje = `Hola, quiero el plan ${nombre} ($${precio})` +
        (extra ? ` con respaldo de información (+$${extra}), total $${total}` : '') + '. Quiero agendar una cita.';
      return `<article class="plan">
        <h4>${nombre}</h4>
        <p class="precio">$${total} <small>MXN</small></p>
        <ul>${incluye.map((i) => `<li>${i}</li>`).join('')}</ul>
        <a class="btn wa" target="_blank" rel="noopener" href="${enlace(mensaje)}">Pedir ${nombre}</a>
      </article>`;
    }).join('');
  }
}

casilla.addEventListener('change', pintar);
document.querySelectorAll('.directo').forEach((a) => { a.href = enlace(); });
pintar();
