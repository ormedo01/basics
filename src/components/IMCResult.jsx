import React from 'react'

const IMCResult = ({ imcData }) => {
  const imcRanges = [
    { min: 0, max: 18.5, classificacao: "Abaixo do peso" },
    { min: 18.5, max: 25, classificacao: "Peso normal" },
    { min: 25, max: 30, classificacao: "Sobrepeso" },
    { min: 30, max: Infinity, classificacao: "Obesidade" }
  ]

  const renderIMCTable = () => {
    if (!imcData) return null

    return (
      <table id="tabela-imc">
        <thead>
          <tr>
            <th>Classificação</th>
            <th>IMC</th>
          </tr>
        </thead>
        <tbody>
          {imcRanges.map((range, index) => {
            const isCurrentRange = imcData.imc >= range.min && imcData.imc < range.max
            const intervalo = range.max === Infinity 
              ? `${range.min} +` 
              : `${range.min} - ${range.max}`
            
            return (
              <tr 
                key={index} 
                className={isCurrentRange ? 'destaque-imc' : ''}
              >
                <td>{range.classificacao}</td>
                <td>{intervalo}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    )
  }

  return (
    <>
      <p>
        Seu IMC é{' '}
        <span id="imc">
          {imcData ? `${parseFloat(imcData.imc).toFixed(2)} - ${imcData.imcDescription}` : ''}
        </span>
      </p>
      <div id="tabela-imc-container">
        {renderIMCTable()}
      </div>
    </>
  )
}

export default IMCResult