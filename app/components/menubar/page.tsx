import React from 'react'
import style from './menubar.module.css'
import Link from 'next/link'

function Menubar() {
  return (
    <div style={{background:'rgb(85, 7, 7)', display:'flex' , justifyContent:'center', alignItems:'center'}}>
        <h1 style={{color:'white'}}>Demo</h1>
        <ul className={style.listyle}>
            <Link href={'/'} className='text-light' style={{marginRight:'40px', textDecoration:'none'}}><li>Home</li></Link>
            <Link href={'/about'} className='text-light' style={{marginRight:'40px',textDecoration:'none'}}><li>About</li></Link>
            <Link href={'/contact'} className='text-light' style={{marginRight:'40px',textDecoration:'none'}}><li>Contact</li></Link>
             <Link href={'/blog'} className='text-light' style={{marginRight:'40px',textDecoration:'none'}}><li>Blog</li></Link>
        </ul>
    </div>
  )
}

export default Menubar