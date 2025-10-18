import { useForm } from '@inertiajs/react';
import React from 'react'
import { useRoute } from 'ziggy-js';
import { Helmet } from 'react-helmet';

export default function Edit({ postData, title }) {
    const route = useRoute();
    const { data, setData, put, processing, errors } = useForm({
        title: postData.title,
        body: postData.body,
    })

    function submit(e) {
        e.preventDefault()
        console.log(data);
        put(route("posts.update", { id: postData.id }))
    }

    return (
        <div>
            <Helmet>
                <title>{title || 'Product Name'}</title>
            </Helmet>
            <div className="max-w-md mx-auto mt-10">
                <h1 className="text-3xl font-bold underline">
                    Edit Page
                </h1>
                <form onSubmit={submit}>
                    <div className="mb-6">
                        <label htmlFor="title" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Title</label>
                        <input type="text" value={data.title} onChange={e => setData('title', e.target.value)} id="title" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Post Title" />
                    </div>
                    {errors.title && <div>{errors.title}</div>}
                    <div className="mb-6">
                        <label htmlFor="content" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Content</label>
                        <textarea value={data.body} onChange={e => setData('body', e.target.value)} id="content" rows="4" className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Write your post here..." ></textarea>
                    </div>
                    {errors.body && <div>{errors.body}</div>}
                    <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Update</button>
                </form>
            </div>
        </div>
    )
}
