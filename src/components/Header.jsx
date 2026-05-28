import { Link ,NavLink} from "react-router-dom";
export default function Header() {
    return (
        <header className="shadow sticky z-50 top-0">
            <nav className="bg-white border-gray-200 px-4 lg:px-6 py-2.5">
                <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
                    <Link to="/" className="flex items-center">
                        <img
                            src="data:image/png;base64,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"
                            className="mr-3 h-12"
                            alt="Logo"
                        />
                    </Link>
                    <div className="flex items-center lg:order-2">
                        <Link
                            to="#"
                            className="text-gray-800 hover:bg-gray-50 focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2 focus:outline-none"
                        >
                            Log in
                        </Link>
                        <Link
                            to="#"
                            className="text-white bg-orange-700 hover:bg-orange-800 focus:ring-4 focus:ring-orange-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2 focus:outline-none"
                        >
                            Get started
                        </Link>
                    </div>
                    <div
                        className="hidden justify-between items-center w-full lg:flex lg:w-auto lg:order-1"
                        id="mobile-menu-2"
                    >
                        <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
                            <li>
                                <NavLink to='/'
                                    className={({isActive}) =>
                                        `block py-2 pr-4 pl-3 duration-200 ${isActive ? "text-orange-700": "text-gray-700"} border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
                                    }
                                >
                                    Home
                                </NavLink>
                            </li>
                            
                            
                        </ul>
                    </div>
                    <div
                        className="hidden justify-between items-center w-full lg:flex lg:w-auto lg:order-1"
                        id="mobile-menu-2"
                    >
                        <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
                            <li>
                                <NavLink to='/about'
                                    className={({isActive}) =>
                                        `block py-2 pr-4 pl-3 duration-200 ${isActive ? "text-orange-700": "text-gray-700"} border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
                                    }
                                >
                                    About
                                </NavLink>
                            </li>
                            
                            
                        </ul>
                    </div>
                    <div
                        className="hidden justify-between items-center w-full lg:flex lg:w-auto lg:order-1"
                        id="mobile-menu-2"
                    >
                        <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
                            <li>
                                <NavLink to='/contact'
                                    className={({isActive}) =>
                                        `block py-2 pr-4 pl-3 duration-200 ${isActive ? "text-orange-700": "text-gray-700"} border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
                                    }
                                >
                                    Contact
                                </NavLink>
                            </li>
                            
                            
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
}

