import { useState } from 'react'
import Boton from './boton'

function BotonPedido() {
  const [pedidos, setPedidos] = useState(0)

  function agregarPedido() {
    console.log('El usuario presiono el boton')
    setPedidos(pedidos + 1)
  }

  function quitarPedido() {
    console.log('El usuario presiono el boton')
    
    if (pedidos > 0) {
      setPedidos(pedidos - 1)
    }
  }

  return (
    <div>
   <p>Pedidos: {pedidos}</p>
   <Boton
  texto="Agregar pedido"
  accion={agregarPedido}
/>
<Boton
  texto="Quitar pedido"
  accion={quitarPedido}
/>
    </div>
  )
}

export default BotonPedido