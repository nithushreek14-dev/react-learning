

import React from 'react'

const Child = React.memo(({text, onClick}) => {

  console.log("children render")
  console.log(text)
  return (
    <div>
      <button onClick={onClick}>child button</button>
    </div>
  )
})

export default Child




