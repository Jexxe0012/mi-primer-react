import BotonPedido from './components/BotonPedido.jsx'
import Titulo from './components/Titulo.jsx'
import Clientes from './components/clientes.jsx'

function App() {
  return (
    <div>
      <h1>Sistema de Taquería</h1>
      <p>Administración de pedidos</p>

      <Titulo />
      <Clientes />
      <BotonPedido />
    
    </div>
  )
}

export default App