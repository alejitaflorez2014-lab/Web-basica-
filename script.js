function calcular() {
    let animal = document.getElementById("animal").value;
    let d1 = parseFloat(document.getElementById("dia1").value);
    let d2 = parseFloat(document.getElementById("dia2").value);
    let d3 = parseFloat(document.getElementById("dia3").value);

    if (!animal || isNaN(d1) || isNaN(d2) || isNaN(d3)) {
        alert("Por favor completa todos los campos correctamente");
        return;
    }

    let total = d1 + d2 + d3;
    let promedio = total / 3;

    let estado = promedio < 8 
        ? "⚠️ Producción baja"
        : "✅ Producción adecuada";

    document.getElementById("resAnimal").innerText = "Animal: " + animal;
    document.getElementById("resTotal").innerText = "Total: " + total + " litros";
    document.getElementById("resPromedio").innerText = "Promedio: " + promedio.toFixed(2);
    document.getElementById("resEstado").innerText = estado;
}