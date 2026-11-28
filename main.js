alert("Hola, estás por ingresar a mi programa, en donde calcularás tus ganancias finales.")

let name = prompt("Nombre de vendedor:")
 
const iva = 0.21
let valor_de_ladrillos = parseFloat(prompt("Ingresa el valor del ladrillo"))
let cantidad_de_ladrillos = parseInt(prompt("Ingresa la cantidad de ladrillos"))
let valor_dolar = parseFloat(prompt("Ingresa el valor del dolar"))
let ganancia_total_usd = valor_de_ladrillos * cantidad_de_ladrillos
let ganancia_total_pesos = valor_de_ladrillos * cantidad_de_ladrillos * valor_dolar


console.log("El valor del ladrillo es de " + valor_de_ladrillos)
console.log("La cantidad de ladrillos es de " + cantidad_de_ladrillos)
console.log("El valor de dolar hoy es de " + valor_dolar)
console.log("el valor total en dolares es de " + ganancia_total_usd)
console.log("el valor total en pesos SIN IVA es de " + ganancia_total_pesos)

// // Adjunto los typeof para dejar asentado que se entendió el contenido de la clase y para que sirven

console.log("El name es " + typeof name)
console.log("El valor_de_ladrillos es " + typeof valor_de_ladrillos)
console.log("El cantidad_de_ladrillos es " + typeof cantidad_de_ladrillos)
console.log("El valor_dolar es " + typeof valor_dolar)
console.log("El ganancia_total_usd es " + typeof ganancia_total_usd)
console.log("El ganancia_total_pesos es " + typeof ganancia_total_pesos)

// separamos las variables del iva para el final y poder dar el monto total bien 

let montoiva = ganancia_total_pesos * iva
let monto_final_pesos = ganancia_total_pesos + montoiva
let es_valido_el_calculo = true

// Adjunto los typeof para dejar asentado que se entendió el contenido de la clase y para que sirven

console.log("El montoiva es " + typeof montoiva)
console.log("El monto_final_pesos es " + typeof monto_final_pesos)
console.log("El es_valido_el_calculo es " + typeof es_valido_el_calculo)

console.log("El iva es de " + montoiva)
alert(name + " el monto total con iva es de: " + monto_final_pesos)
console.log("Es valido el calculo? " + es_valido_el_calculo)
