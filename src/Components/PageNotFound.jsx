import React from 'react'

const PageNotFound = ({name}) => {
  return (
    <div className='page-not-found'>
      <h1>404 :(</h1>
      <p>Opss... Não encontramos os Dados de {name}</p>
    </div>
  )
}

export default PageNotFound
