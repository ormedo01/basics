import React, { useState } from 'react'

const IMCForm = ({ onCalculate, loading }) => {
  const [altura, setAltura] = useState('')
  const [peso, setPeso] = useState('')
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}
    
    if (!altura || isNaN(parseFloat(altura)) || parseFloat(altura) <= 0) {
      newErrors.altura = 'Digite uma altura válida em metros (ex: 1.75)'
    }
    
    if (!peso || isNaN(parseFloat(peso)) || parseFloat(peso) <= 0) {
      newErrors.peso = 'Digite um peso válido em kg (ex: 70)'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      const alturaFloat = parseFloat(altura)
      const pesoFloat = parseFloat(peso)
      
      onCalculate(alturaFloat, pesoFloat)
    }
  }

  const handleAlturaChange = (e) => {
    setAltura(e.target.value)
    if (errors.altura) {
      setErrors(prev => ({ ...prev, altura: null }))
    }
  }

  const handlePesoChange = (e) => {
    setPeso(e.target.value)
    if (errors.peso) {
      setErrors(prev => ({ ...prev, peso: null }))
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="row">
        <label>Altura:</label>
        <input 
          type="text" 
          placeholder="Digite sua altura (em metros)"
          value={altura}
          onChange={handleAlturaChange}
          disabled={loading}
        />
        {errors.altura && <span style={{color: 'red', fontSize: '12px'}}>{errors.altura}</span>}
      </div>
      <div className="row">
        <label>Peso:</label>
        <input 
          type="text" 
          placeholder="Digite seu peso (em kg)"
          value={peso}
          onChange={handlePesoChange}
          disabled={loading}
        />
        {errors.peso && <span style={{color: 'red', fontSize: '12px'}}>{errors.peso}</span>}
      </div>
      <div className="row">
        <button type="submit" disabled={loading}>
          {loading ? 'Calculando...' : 'Calcular IMC'}
        </button>
      </div>
    </form>
  )
}

export default IMCForm