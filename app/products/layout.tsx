'use client'

import React from 'react'
import BreadCrumb from './BreadCrumb'


function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <BreadCrumb />
      {children}
    </div>
  )
}

export default RootLayout