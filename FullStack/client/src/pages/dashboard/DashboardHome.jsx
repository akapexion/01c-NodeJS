import React from 'react'

const DashboardHome = () => {

  const myServer = import.meta.env.VITE_BASEURL;
  console.log(myServer);
  return (
    <div>DashboardHome</div>
  )
}

export default DashboardHome