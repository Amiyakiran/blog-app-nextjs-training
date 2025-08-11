
import React from 'react'


export async function generateStaticParams() {
    const res = await fetch("https://api.englishstudio.in/api/website/getActiveBlogs")
    const blog = await res.json()
    return blog?.data.map((item: { id: number }) => ({
    id: item.id.toString(),
  }));
};


const getBlogDetails = async (id: any) => {
    const res = await fetch(`https://api.englishstudio.in/api/website/getBlogById/${id}`)

    const data = await res.json();
    return data.data
}

async function BlogDetails({
    params,
}: {
    params: { id: string }
}) {

    const blog = await getBlogDetails(params.id)

    return (
        <>
            {/* <Link href={'/blog'}><h4>Back to blogs</h4></Link> */}
            <div className='container'>
                <h1 className='text-center my-5'>{blog.title}</h1>
                <div>
                    <img src={blog.tumbnail_image_path} alt="no image" className='w-100' />

                    <div dangerouslySetInnerHTML={{ __html: blog.description }} className='mt-5' />
                </div>
            </div>
        </>

    )
}

export default BlogDetails

