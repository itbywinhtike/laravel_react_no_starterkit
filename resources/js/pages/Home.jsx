import { Link, usePage } from '@inertiajs/react'
import { useEffect, useState } from 'react';
import { useRoute } from 'ziggy-js';
import { Helmet } from 'react-helmet';


const Home = ({ posts, title }) => {
  const route = useRoute();
  const { flash } = usePage().props
  const [flashMsg, setFlashMsg] = useState(flash.message)

  console.log(posts);

  useEffect(() => {
    if (flash.message) {
      setFlashMsg(flash.message)
      const timer = setTimeout(() => {
        setFlashMsg(null)
      }, 5000)
      // cleanup function (prevent memory leaks)
      return () => clearTimeout(timer)
    }
  }, [flash.message]) // run only when flash.message changes

  return (
    <>
      <Helmet>
        <title>{title || 'Product Name'}</title>
      </Helmet>
      {flashMsg && (
        <div className=' p-2'>
          <div className="flex items-center p-4 mb-4 text-sm text-green-800 rounded-lg bg-green-50 dark:bg-gray-800 dark:text-green-400" role="alert">
            <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
            </svg>
            <span className="sr-only">Info</span>
            <div>
              <span className="font-medium">Success alert!</span> {flash.message}
            </div>
          </div>
        </div>
      )}
      <div className="relative overflow-x-auto">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">
                No
              </th>
              <th scope="col" className="px-6 py-3">
                Title
              </th>
              <th scope="col" className="px-6 py-3">
                Body
              </th>
              <th scope="col" className="px-6 py-3">

              </th>
            </tr>
          </thead>
          <tbody>
            {posts.data.map((post, index) => (
              <tr key={post.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                  {post.id}
                </th>
                <td className="px-6 py-4">
                  <h2>{new Date(post.created_at).toLocaleDateString()}</h2>
                  {post.title}
                </td>
                <td className="px-6 py-4">
                  {post.body}
                </td>
                <td className="px-6 py-4">
                  <Link href={route("posts.show", { id: post.id })} className="font-medium text-blue-600 dark:text-blue-500 hover:underline">Learn More</Link>
                </td>
              </tr>))}
          </tbody>
        </table>
      </div>

      {/* {posts.links.map((link, index) => (
  <Link
    key={index}
    href={link.url || '#'}
    className={link.active ? 'font-bold text-blue-600' : ''}
    dangerouslySetInnerHTML={{ __html: link.label }}
  />
))} */}

      <div className="flex justify-center items-center p-3 bg-gray-600 ">
        <nav aria-label="Page navigation example" className="mt-4">
          <ul className="flex items-center -space-x-px h-8 text-sm">
            {posts.links.map((link, index) => (
              <li key={index}>
                <Link
                  href={link.url || '#'}
                  // Dynamic classes for active/inactive/disabled
                  className={
                    `
              flex items-center justify-center px-3 h-8 leading-tight 
              border border-gray-300
              dark:border-gray-700
              ${link.active
                      ? 'z-10 text-blue-600 border-blue-300 bg-blue-50 hover:bg-blue-100 hover:text-blue-700 dark:bg-gray-700 dark:text-white'
                      : link.url
                        ? 'text-gray-500 bg-white hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white'
                        : 'text-gray-400 bg-gray-100 dark:bg-gray-900 dark:text-gray-600 cursor-not-allowed'
                    }
              ${index === 0 ? 'rounded-s-lg' : ''}
              ${index === posts.links.length - 1 ? 'rounded-e-lg' : ''}
            `
                  }
                  dangerouslySetInnerHTML={{ __html: link.label }}
                />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  )
}


export default Home