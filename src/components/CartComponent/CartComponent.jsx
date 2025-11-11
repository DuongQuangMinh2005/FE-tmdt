import { Card, Image } from 'antd'
import React from 'react'
import Meta from 'antd/es/card/Meta'
import { StyleNameProduct, WrapperCardStyle, WrapperImageStyle, WrapperPriceDiscountText, WrapperPriceText, WrapperReportText, WrapperStyleTextSell } from './style'
import { StarFilled } from '@ant-design/icons'
import logo from '../../assets/images/logo1.png'

const CartComponent = (props) => {
    const { countInStock, description, image, name, price, rating, type, discount, selled } = props;
    return (
        <WrapperCardStyle
            hoverable
            headStyle={{ width: '200px', height: '200px' }}
            style={{ width: 200 }}
            bodyStyle={{ padding: '10px' }}
            cover={<img alt="example" src="https://cdn.xtmobile.vn/vnt_upload/product/09_2025/thumbs/600_iPhone_17_Pro_trang_1_1.jpg" />}
        >
            <WrapperImageStyle src={logo} alt="logo" />
            <StyleNameProduct>{name}</StyleNameProduct>
            <WrapperReportText>
                <span style={{ marginRight: '4px' }}>
                    <span>{rating}</span> <StarFilled style={{ fontSize: '12px', color: 'yellow' }} />
                </span>
                <WrapperStyleTextSell> | Đã bán {selled || 1000}</WrapperStyleTextSell>
            </WrapperReportText>
            <WrapperPriceText style={{ marginRight: '8px' }}>
                {price}
                <WrapperPriceDiscountText>
                    {discount || 5} %
                </WrapperPriceDiscountText>
            </WrapperPriceText>
        </WrapperCardStyle>

    )
}

export default CartComponent