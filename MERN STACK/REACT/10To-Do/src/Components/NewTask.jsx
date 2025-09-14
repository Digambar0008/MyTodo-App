import React from 'react'
import { Link } from 'react-router-dom';
import AddListBtn from './AddListBtn'

export default function NewTask() {
    return (
        <div className='bg-orange-100 p-2  w-screen h-screen'>
            <div className='bg-gradient-to-b from-orange-300 to-orange-300 rounded-xl ml-5 w-sm h-screen'>
                <div>
                    <AddListBtn />
                </div>
            </div>
        </div>
    )
}