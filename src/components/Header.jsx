import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // ต้อง import Link เข้ามา

const Header = () => {
    // State สำหรับจัดการการเปิด-ปิดเมนูบนมือถือ
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // ข้อมูลเมนู (คุณสามารถปรับเปลี่ยนได้ตามต้องการ)
    const menuItems = [
        { name: 'หน้าแรก', link: '/' },
        { name: 'อาหาร', link: '/products' },
        { name: 'เกี่ยวกับเรา', link: '/about' },
        { name: 'ติดต่อเรา', link: '/contact' },
    ];

    return (
        <header className='bg-gray-600 text-white p-4'>
            <div className='container mx-auto py-2'>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center'>
                        <h1 className='text-2xl font-bold'>Street food</h1>
                    </div>

                    {/* Hamburger Icon */}
                    <button className='block lg:hidden cursor-pointer' onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        <i className={`bi ${isMenuOpen ? 'bi-x' : 'bi-list'} text-3xl`}></i>
                    </button>

                    {/* Desktop Navigation Menu */}
                    <nav className='hidden lg:flex items-center space-x-8'>
                        {menuItems.map((item) => (
                            <Link
                                key={item.name}
                                to={item.link}
                                className='text-lg hover:text-gray-300 transition-all duration-300 font-semibold hover:underline'
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            <nav className={`lg:hidden absolute left-0 top-16 w-2/3 bg-purple-950 text-white h-full transform transition-transform duration-300 ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} z-50`}>
                <div className='p-4'>
                    {menuItems.map((item) => (
                        <Link
                            key={item.name}
                            to={item.link}
                            className='block text-lg py-2 hover:text-gray-300 transition-all duration-300 font-semibold hover:underline'
                            onClick={() => setIsMenuOpen(false)} // ปิดเมนูเมื่อคลิก
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>
            </nav>
            {/* Overlay สำหรับ Mobile Menu */}
            {isMenuOpen && <div className='fixed inset-0 bg-black bg-opacity-50 z-40' onClick={() => setIsMenuOpen(false)}></div>}
        </header>
    );
};

export default Header;