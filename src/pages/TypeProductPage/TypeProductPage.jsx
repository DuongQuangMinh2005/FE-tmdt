import React, { Fragment } from 'react'
import NavbarComponent from '../../components/NavbarComponent/NavbarComponent'
import CartComponent from '../../components/CartComponent/CartComponent'
import { Col, Pagination, Row } from 'antd'
import { WrapperNavbar, WrapperProduct } from './style'

const TypeProductPage = () => {
    const onChange = () => { }
    return (
        <div style={{ width: '100%', background: '#efefef' }}>
            <div style={{ width: '1270px', margin: '0 auto' }}>
                <Row style={{ flexWrap: 'nowrap', paddingTop: '10px' }}>
                    <WrapperNavbar span={4}>
                        <NavbarComponent />
                    </WrapperNavbar>
                    <Col span={20}>
                        <WrapperProduct >
                            <CartComponent />
                            <CartComponent />
                            <CartComponent />
                            <CartComponent />
                            <CartComponent />
                            <CartComponent />
                            <CartComponent />
                        </WrapperProduct>
                        <div style={{ textAlign: 'center', marginTop: '10px' }}>
                            <Pagination defaultCurrent={2} total={100} onChange={onChange} />
                        </div>
                    </Col>
                </Row>
            </div>
        </div>
    )
}

export default TypeProductPage