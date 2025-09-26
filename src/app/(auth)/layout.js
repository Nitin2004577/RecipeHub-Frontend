import React from 'react'
import Image from 'next/image'
import loginSignupImage from '@/assets/images/login-signup.jpeg'

const AuthLayout = ({ children }) => {
    return (
        <div className="flex justify-center items-center min-h-screen">
            <div className="shadow-2xl flex items-stretch bg-gray-100 border border-gray-200 rounded-xl">

                {/* Image Section */}
                <div className="hidden md:block w-[400px] relative">
                    <Image
                        src={loginSignupImage}
                        alt="Delicious Food"
                        fill
                        className="object-cover rounded-l-xl"
                    />
                </div>
                {/* Form / children */}
                <div className='w-[500px]'>
                    {children}
                </div>
            </div>
        </div>
    )
}

export default AuthLayout