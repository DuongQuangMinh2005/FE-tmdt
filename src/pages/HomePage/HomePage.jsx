import React from 'react'
import TypeProduct from '../../components/TypeProduct/TypeProduct'
import { WrapperButtonMore, WrapperProduct, WrapperTypeProduct } from './style'
import SliderComponent from '../../components/SliderComponent/SliderComponent'
import slider1 from '../../assets/images/slide1.jpg'
import slider2 from '../../assets/images/slidee2.jpg'
import slider3 from '../../assets/images/slidee3.jpg'
import CartComponent from '../../components/CartComponent/CartComponent'
import { useQuery } from '@tanstack/react-query'
import * as ProductService from '../../services/ProductService'

const HomePage = () => {
    const arr = ['TV', 'Tu Lanh', 'Lap Top']
    const fetchProductAll = async () => {
        const res = await ProductService.getAllProduct(); // <-- phải có dấu ()
        console.log('res', res);
        return res;
    }
    const { isLoading, data: products } = useQuery(['products'], fetchProductAll, { retry: 3, retryDelay: 1000 });
    console.log('data', products);
    return (
        <>
            <div style={{ width: '1270px', margin: '0 auto' }}>
                <WrapperTypeProduct>
                    {arr.map((item) => {
                        return (
                            <TypeProduct name={item} key={item} />
                        )
                    })}
                </WrapperTypeProduct>
            </div>
            <div className="body" style={{ width: '100%', backgroundColor: '#efefef' }}>
                <div id="container" style={{ height: '1000px', width: '1270px', margin: '0 auto' }}>
                    <SliderComponent arrImages={[slider1, slider2, slider3]} />
                    <WrapperProduct>
                        {products?.data?.map((product) => {
                            return (
                                <CartComponent
                                    key={product._id}
                                    countInStock={product.countInStock}
                                    description={product.description}
                                    image={product.image}
                                    name={product.name}
                                    price={product.price}
                                    rating={product.rating}
                                    type={product.type}
                                    selled={product.selled}
                                    discount={product.discount} />
                            )
                        })}
                    </WrapperProduct>
                    <div style={{ width: '100%', display: 'flex', justifyContent: 'center', marginTop: '10px' }}>
                        <WrapperButtonMore textButton="Xem thêm" type="outline" styleButton={{
                            border: "1px solid rgb(11, 116, 229)", color: "rgb(11, 116, 229)",
                            width: '240px', height: '38px', borderRadius: '4px'
                        }}
                        />
                    </div>
                </div>
            </div>
        </>

    )
}

export default HomePage