import React from 'react'
import { Link ,Outlet,useNavigate} from 'react-router'
function Layout({name}) {
    const navigate = useNavigate()
    const goToSettings=()=>{
        navigate('/admin/settings')
    }
  return (
    <div className='flex justify-between '>
      <div className='w-2/11 h-lvh bg-amber-600'>
        <ul className='flex flex-col gap-5 items-start p-3 text-amber-50 text-2xl'>
            <li ><Link to={'/admin/dashboard'}>Dashboard</Link></li>
            <li><Link to={'/admin/orders'}>Manage Orders</Link></li>
            <li><Link to={'/admin/products'}>Manage Products</Link></li>
            <li><Link to={'/admin/users'}>Manage Users</Link></li>
            <li><button onClick={goToSettings}>Settings</button></li>
        </ul>
      </div>
      <div className='w-9/11 h-lvh bg-amber-200'>
        <Outlet/>
      </div>
    </div>
  )
}

export default Layout
