// Classe Pessoa como um hook customizado ou classe ES6
export class Pessoa {
  constructor(altura, peso) {
    if (!altura || !peso) {
      throw new Error("Altura e peso são obrigatórios")
    }
    this.altura = altura
    this.peso = peso
  }
}

export class Nutricionista extends Pessoa {
  constructor(altura, peso) {
    super(altura, peso)
  }
}

// Serviço para cálculo de IMC
export const imcService = {
  async calcularIMC(altura, peso) {
    try {
      const response = await fetch('http://localhost:3000/imc/calculate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          height: altura, 
          weight: peso 
        }),
      })

      if (response.ok) {
        return await response.json()
      } else {
        throw new Error('Erro na API')
      }
    } catch (error) {
      // Fallback: calcular IMC localmente
      const imc = peso / (altura * altura)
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

      return {
        imc,
        imcDescription
      }
    }
  }
}

// Hook personalizado para gerenciar o cálculo de IMC
import { useState } from 'react'

export const useIMCCalculation = () => {
  const [imcData, setImcData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const calcularIMC = async (altura, peso) => {
    setLoading(true)
    setError(null)
    
    try {
      const nutricionista = new Nutricionista(altura, peso)
      const result = await imcService.calcularIMC(nutricionista.altura, nutricionista.peso)
      setImcData(result)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setImcData(null)
    setError(null)
  }

  return {
    imcData,
    loading,
    error,
    calcularIMC,
    reset
  }
}