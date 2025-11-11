import React from 'react'
import HeadersComponent from '../HeaderComponent/HeaderComponent'

const DefaultComponent = ({ children }) => {
    return (
        <div>
            <HeadersComponent />
            {children}
        </div>
    )
}

export default DefaultComponent