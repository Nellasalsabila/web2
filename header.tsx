import { headers } from 'next/headers';
import Link from 'next/link';

const header = () => {
    return (
        <header className='bg-red-950 text-orange-900 py-4 sticky top-0'>
            <nav className='container mx-auto flex justify-between items-center '>
                <Link href="/" className='text-2xl font-bold text-white'>
                Baale
                </Link>
                <ul className='flex space-x-4 text-amber-500'>
                    <li>
                        <Link href ="/" className='hover:text-white'>
                        Home 
                        </Link>
                    </li> <li>
                        <Link href="/portofolio" className='hover:text-white'>
                        portofolio
                        </Link>
                    </li>
                    <li>
                        <Link href="/blog" className='hover:text-white'>
                        blog
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
};

export default header;