import React from 'react'
import style from './about.module.css'

function Page() {
  return (
    <>
      <div style={{display:'flex', justifyContent:'center', alignItems:'center', flexDirection:'column'}}>
          <h1 className={style.h1style}>About Us</h1>
          <hr className='bg-dark' style={{width:'100px', height:'5px'}} />
      </div>

      
      
    </>
  )
}

export default Page