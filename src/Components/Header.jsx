import { Link } from 'react-router-dom'

function Header () {
  return (
    <div>
      <header className='bg-blue-500 p-3'>
        <nav className='w-75 m-auto'>
          <div className='flex gap-4 text-white font-bold hover:text-amber-400'>
            <Link to='/'>Home</Link>
            <Link to='/about'>About</Link>
            <Link to='/product'>Product</Link>
            <Link to='/contact'>Contact</Link>
          </div>
        </nav>
      </header>
    </div>
  )
}

export default Header
