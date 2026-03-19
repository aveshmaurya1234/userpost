import React from 'react'

const UserCard = ({array, handleDelete, handleEdit}) => {
    
  return (
    <main className="max-w-xl mx-auto mt-6">
        {
            array.map((elem, index) => (
                <div key={index} className="bg-white shadow-md rounded-md mb-6">
                    <div className="flex items-center p-4">
                        <img className="rounded-full w-10 h-10 mr-3" src={elem.user_url}  alt="avatar"  />
                        <span className="font-bold">{elem.name}</span>
                    </div>
                    <img className="w-full h-90 object-cover" src={elem.image_url} alt="post"  />
                    <div className="p-2">
                        <p className="mb-2 font-semibold text-gray-600 "> <span className="font-bold text-black">{elem.name}</span> {elem.caption} </p>
                        <div className="flex space-x-4 text-gray-500">
                            <button>❤️ Like</button>
                            <button> Comment</button>
                        </div>
                        <div className="flex justify-between mt-5">
                            <button onClick={() => handleEdit(index)} className="bg-yellow-400 cursor-pointer px-4 py-1 rounded font-semibold" > Update </button>
                            <button onClick={() => handleDelete(index)} className="bg-red-500 cursor-pointer text-white px-4 py-1 rounded font-semibold" >  Delete </button>
                        </div>
                    </div>
                </div>
            ))
        }
    </main>
  )
}

export default UserCard
