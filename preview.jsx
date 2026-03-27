"use client";
import { useState } from "react";

export default function App() {
  const [cliente, setCliente] = useState("");
  const [telefono, setTelefono] = useState("");
  const [tipo, setTipo] = useState("Lona");
  const [ancho, setAncho] = useState(0);
  const [alto, setAlto] = useState(0);
  const [precioBase, setPrecioBase] = useState(200);
  const [cantidad, setCantidad] = useState(1);
  const [anticipo, setAnticipo] = useState(0);
  const [fechaEntrega, setFechaEntrega] = useState("");

  const area = ancho * alto;

  const total =
    tipo === "Lona"
      ? area * precioBase * cantidad
      : precioBase * cantidad;

  const restante = total - anticipo;

  const generarTexto = () => {
    return `🧾 PargoGrafico

Cliente: ${cliente}
Tel: ${telefono}
Trabajo: ${tipo}
${tipo === "Lona" ? `Medidas: ${ancho} x ${alto} m\n` : ""}
Cantidad: ${cantidad}

Total: $${total.toFixed(2)}
Anticipo: $${anticipo}
Restante: $${restante.toFixed(2)}

Entrega: ${fechaEntrega}

⚠️ Anticipo no reembolsable
Trabajo aprobado por cliente`;
  };

  const copiarNota = () => {
    navigator.clipboard.writeText(generarTexto());
    alert("Nota copiada");
  };

  const enviarWhatsApp = () => {
    const texto = encodeURIComponent(generarTexto());
    window.open(`https://wa.me/?text=${texto}`, "_blank");
  };

  const imprimir = () => {
    const ventana = window.open("", "_blank");
    ventana.document.write(`
      <html>
      <body style="font-family:Arial;padding:20px">
      <h2>PargoGrafico</h2>
      <p>${generarTexto().replace(/\n/g, "<br>")}</p>
      <script>window.print()</script>
      </body>
      </html>
    `);
    ventana.document.close();
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial", maxWidth: 400 }}>
      <h2>PargoGrafico - Nota PRO</h2>

      <input placeholder="Cliente" onChange={(e) => setCliente(e.target.value)} /><br/><br/>
      <input placeholder="Teléfono" onChange={(e) => setTelefono(e.target.value)} /><br/><br/>

      <select onChange={(e) => setTipo(e.target.value)}>
        <option>Lona</option>
        <option>Playeras</option>
        <option>Bordado</option>
        <option>DTF</option>
      </select><br/><br/>

      {tipo === "Lona" && (
        <>
          <input type="number" placeholder="Ancho (m)" onChange={(e) => setAncho(Number(e.target.value))} /><br/><br/>
          <input type="number" placeholder="Alto (m)" onChange={(e) => setAlto(Number(e.target.value))} /><br/><br/>
        </>
      )}

      <input type="number" placeholder="Precio base" value={precioBase} onChange={(e) => setPrecioBase(Number(e.target.value))} /><br/><br/>
      <input type="number" placeholder="Cantidad" value={cantidad} onChange={(e) => setCantidad(Number(e.target.value))} /><br/><br/>
      <input type="number" placeholder="Anticipo" onChange={(e) => setAnticipo(Number(e.target.value))} /><br/><br/>
      <input type="date" onChange={(e) => setFechaEntrega(e.target.value)} /><br/><br/>

      <h3>Total: ${total.toFixed(2)}</h3>
      <h3>Restante: ${restante.toFixed(2)}</h3>

      <button onClick={copiarNota}>Copiar</button><br/><br/>
      <button onClick={enviarWhatsApp}>WhatsApp</button><br/><br/>
      <button onClick={imprimir}>PDF / Imprimir</button>
    </div>
  );
}