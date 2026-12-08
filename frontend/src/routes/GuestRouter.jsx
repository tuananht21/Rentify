import { useEffect } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { useInfo } from '../hooks/useInfo'

const GuestRouter = () => {
  const { info } = useInfo()
  const navigate = useNavigate()

  useEffect(() => {
    if (info?._id) {
      if (info?.role === 'admin') {
        navigate('/admin/dashboard')
      } else {
        navigate('/')
      }
    }
  }, [info?._id, info?.role, navigate])

  return <Outlet />
}

export default GuestRouter