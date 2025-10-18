import { Link, useForm } from "@inertiajs/react";
import { useRoute } from "ziggy-js";
import { useState } from "react";
import { Helmet } from 'react-helmet';

export default function Show({ post, title }) {
    const route = useRoute();
    const { delete: destroy, processing } = useForm();
    const [isOpen, setIsOpen] = useState(false);

    const removeHandler = (id) => {
        destroy(route("posts.destroy", { id }), {
            onSuccess: () => setIsOpen(false),
        });
    };

    return (
        <div>
            <Helmet>
                <title>{title || 'Product Name'}</title>
            </Helmet>
            <div className="relative overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs uppercase bg-gray-50 text-gray-700">
                        <tr>
                            <th className="px-6 py-3">No</th>
                            <th className="px-6 py-3">Title</th>
                            <th className="px-6 py-3">Body</th>
                            <th className="px-6 py-3">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr
                            key={post.id}
                            className="bg-white border-b border-gray-200 dark:bg-gray-800"
                        >
                            <td className="px-6 py-4">{post.id}</td>
                            <td className="px-6 py-4">
                                <Link href={`/posts/${post.id}`}>
                                    <h2>{new Date(post.created_at).toLocaleDateString()}</h2>
                                    {post.title}
                                </Link>
                            </td>
                            <td className="px-6 py-4">{post.body}</td>
                            <td className="px-6 py-4">
                                <Link
                                    href={route("posts.edit", { id: post.id })}>
                                    <button type="button" class="focus:outline-none text-white bg-purple-700 hover:bg-purple-800 focus:ring-4 focus:ring-purple-300 font-medium rounded-lg text-sm px-5 py-2.5 mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900">Edit</button>
                                </Link>
                                &nbsp;|&nbsp;
                                <button
                                    onClick={() => setIsOpen(true)}
                                    className="text-white bg-red-700 hover:bg-red-800 px-5 py-2.5 rounded-lg text-sm"
                                >
                                    Remove
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            {isOpen && (
                <div className=" fixed mb-0 flex justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full">
                    <div className="relative p-4 w-full max-w-md max-h-full">
                        <div className="relative bg-white rounded-lg shadow-sm dark:bg-gray-700">
                            <button onClick={() => setIsOpen(false)} type="button" className="absolute top-3 end-2.5 text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white" data-modal-hide="popup-modal">
                                <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6" />
                                </svg>
                                <span className="sr-only">Close modal</span>
                            </button>
                            <div className="p-4 md:p-5 text-center">
                                <svg className="mx-auto mb-4 text-gray-400 w-12 h-12 dark:text-gray-200" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 11V6m0 8h.01M19 10a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                                </svg>
                                <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">Are you sure you want to delete this product?</h3>
                                <button onClick={() => removeHandler(post.id)} data-modal-hide="popup-modal" type="button" className="text-white bg-red-600 hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg text-sm inline-flex items-center px-5 py-2.5 text-center">
                                    Yes, I'm sure
                                </button>
                                <button onClick={() => setIsOpen(false)} data-modal-hide="popup-modal" type="button" className="py-2.5 px-5 ms-3 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700">No, cancel</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}
