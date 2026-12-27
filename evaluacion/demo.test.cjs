// node --test evaluacion/demo.test.cjs
// These exercise the five public examples only, separately from the APK.
const test = require('node:test')
const assert = require('node:assert/strict')
const match = require('../docs/reglas.js')

const cases = [
  ['No puedo guardar el presupuesto', 'save'],
  ['No puedo guardar el presupuesto, me sale acceso denegado', 'where'],
  ['Me sale acceso denegado al entrar en la carpeta de facturación', 'folder'],
  ['La carpeta abre pero no me deja guardar la factura', 'save'],
  ['Error al extraer el ZIP que me envió el proveedor', 'zip'],
  ['No encuentro el correo de confirmación del pedido', 'mail'],
  ['No se ve la segunda pantalla', 'screen'],
  ['El principal funciona y el segundo monitor no', 'mode'],
  ['Quiero entrar en la carpeta', 'clarify'],
  ['No puedo entrar en la carpeta y no se ve el segundo monitor', 'multiple'],
  ['No me llegan los correos de clientes', 'other'],
  ['No puedo imprimir la factura', 'other'],
  ['Me piden aprobar un inicio de sesión que no reconozco', 'stop'],
  ['Me da error al abrir un ZIP sospechoso', 'stop'],
  ['I can’t save the quote', 'save'],
  ['I get access denied when saving my quote', 'where'],
  ['I cannot open the shared folder', 'folder'],
  ['Windows cannot unzip the file', 'zip'],
  ['I can’t find an email from a supplier', 'mail'],
  ['My second screen is blank', 'screen']
]
for (const [description, expected] of cases) {
  test(description, () => assert.equal(match(description), expected))
}
