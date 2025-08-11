import React from 'react'
import style from './blog.module.css'
import Link from 'next/link'

const getBlogs = async () => {
    const res = await fetch('https://api.englishstudio.in/api/website/getActiveBlogs')
    // console.log(res);

    if (!res.ok) {
        throw new Error("Failed to fetch blogs")
    }

    const data = await res.json()
    return data?.data || []
}


async function Blog() {

    const blogs = await getBlogs()

    return (
        <>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
                <h1 className={style.h1style}>Blog</h1>
                <hr style={{ width: '100px', height: '5px', backgroundColor: 'black', }} />
            </div>

            <div className='container-fluid'>
                <div className="row">
                    {
                    blogs.map((item: any) => (
                     
                          <div className="col-md-4">
                            <Link href={`/blog/${item.id}`}>
                            <div className='border shadow p-3 m-4 text-center'>
                                <img src={item.tumbnail_image_path} alt=" no image" style={{ width: '100%', height:'300px' }} />
                                <h4 style={{ textAlign: 'center' }}>{item.title.slice(0,25)}...</h4>
                                {/* <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque eveniet explicabo odit ipsam veritatis eligendi ducimus ab, aliquid, reprehenderit quidem eius, recusandae adipisci magnam. Ab quia temporibus hic saepe eum.</p> */}
                                <button className='btn btn-outline-dark mt-3'>View Blog</button>
                                {/* <div dangerouslySetInnerHTML={{ __html: item.description }} /> */}
                            </div>
                            </Link>
                        </div>  
                    
                    ))
                }
                </div>

                


              
            </div>
        </>
    )
}

export default Blog