import React, { useState } from 'react'
import IMCForm from './components/IMCForm'
import IMCResult from './components/IMCResult'

function App() {
  const [imcData, setImcData] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleIMCCalculation = async (height, weight) => {
    setLoading(true)
    try {
      const response = await fetch('http://localhost:3000/imc/calculate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ height, weight }),
      })

      if (response.ok) {
        const data = await response.json()
        setImcData(data)
      } else {
        throw new Error('Erro ao calcular IMC')
      }
    } catch (error) {
      console.error('Erro:', error)
      // Fallback: calcular IMC localmente se a API não estiver disponível
      const imc = weight / (height * height)
      let imcDescription = ''
      
      if (imc < 18.5) {
        imcDescription = 'Abaixo do peso'
      } else if (imc < 25) {
        imcDescription = 'Peso normal'
      } else if (imc < 30) {
        imcDescription = 'Sobrepeso'
      } else {
        imcDescription = 'Obesidade'
      }

      setImcData({
        imc,
        imcDescription
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <div className="data">
        <div className="form">
          <IMCForm onCalculate={handleIMCCalculation} loading={loading} />
        </div>
      </div>
      <div className="data">
        <IMCResult imcData={imcData} />
      </div>
    </div>
  )
}

export default App