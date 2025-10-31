import React from 'react'
import Image from 'next/image';
import logo from '@/assets/images/recipehub-white-text.png';
import { HOME_ROUTE } from '@/constants/routes';
const Footer = () => {
    return (
        <>
            <div className="bg-black text-white py-8 px-4 mt-8">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:justify-between md:items-center">
                    <div className="mb-6 md:mb-0 flex flex-col gap-4 items-start">
                        <Image className="w-40" src={logo} alt="logo" />
                        <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded mb-2 text-sm">Subscribe to Newsletter</button>
                        <span className="text-xs">© 2025 RecipeHub</span>
                    </div>
                    <div className="flex flex-col md:flex-row md:space-x-16 mb-6 md:mb-0">
                        <div className="mb-4 md:mb-0">
                            <span className="font-semibold text-md">Pages</span>
                            <ul className="text-gray-300 text-md space-y-1 mt-1">
                                <li><a href={HOME_ROUTE} className="hover:underline">Home</a></li>
                                <li><a href="#" className="hover:underline">Recipes</a></li>
                                <li><a href="#" className="hover:underline">About</a></li>
                            </ul>
                        </div>
                    </div>
                    <div>
                        <span className="font-semibold text-md">Terms and Conditions</span>
                        <ul className="text-gray-300 text-md space-y-1 mt-1">
                            <li><a href="#" className="hover:underline">User Agreement</a></li>
                            <li><a href="#" className="hover:underline">Privacy Policy</a></li>
                        </ul>
                        <div className="flex flex-col items-start">
                            <span className="font-semibold text-md  mt-4 mb-1">Connect with us through</span>
                            <div className="flex space-x-3">
                                <a href="#" aria-label="Instagram"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5zm4.25 3.25a5.25 5.25 0 1 1 0 10.5a5.25 5.25 0 0 1 0-10.5zm0 1.5a3.75 3.75 0 1 0 0 7.5a3.75 3.75 0 0 0 0-7.5zm5.25.75a1 1 0 1 1-2 0a1 1 0 0 1 2 0z" /></svg></a>
                                <a href="#" aria-label="Facebook"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.522-4.477-10-10-10S2 6.478 2 12c0 4.991 3.657 9.128 8.438 9.877v-6.987h-2.54v-2.89h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89c1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.242 0-1.63.771-1.63 1.562v1.875h2.773l-.443 2.89h-2.33v6.987C18.343 21.128 22 16.991 22 12" /></svg></a>
                                <a href="#" aria-label="Twitter"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.46 5.924c-.793.352-1.645.59-2.54.698a4.48 4.48 0 0 0 1.963-2.475a8.94 8.94 0 0 1-2.828 1.082a4.48 4.48 0 0 0-7.64 4.086A12.72 12.72 0 0 1 3.11 4.86a4.48 4.48 0 0 0 1.39 5.976a4.47 4.47 0 0 1-2.03-.56v.057a4.48 4.48 0 0 0 3.6 4.393a4.5 4.5 0 0 1-2.025.077a4.48 4.48 0 0 0 4.18 3.11A8.98 8.98 0 0 1 2 19.54a12.7 12.7 0 0 0 6.88 2.02c8.26 0 12.78-6.84 12.78-12.78c0-.195-.004-.39-.013-.583A9.14 9.14 0 0 0 24 4.59a8.98 8.98 0 0 1-2.54.698z" /></svg></a>
                                <a href="#" aria-label="YouTube"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M21.8 8.001s-.2-1.4-.8-2.001c-.8-.8-1.7-.8-2.1-.8C15.1 5 12 5 12 5h-.1s-3.1 0-6.9.2c-.4 0-1.3 0-2.1.8c-.6.6-.8 2-.8 2S2 9.6 2 11.2v1.6c0 1.6.2 3.2.2 3.2s.2 1.4.8 2c.8.8 1.8.8 2.2.9c1.6.2 6.8.2 6.8.2s3.1 0 6.9-.2c.4 0 1.3 0 2.1-.8c.6-.6.8-2 .8-2s.2-1.6.2-3.2v-1.6c0-1.6-.2-3.2-.2-3.2zM9.8 15.1V8.9l6.4 3.1l-6.4 3.1z" /></svg></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Footer