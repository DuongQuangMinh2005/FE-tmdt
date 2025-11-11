import React, { useEffect, useState } from 'react'
import { WrapContentProfile, wrapperHeader, WrapperInput, WrapperLabel, WrapperUploadFile } from './style'
import InputForm from '../../components/InputForm/InputForm'
import ButtonComponent from '../../components/ButtonComponent/ButtonComponent';
import { useDispatch, useSelector } from 'react-redux';
import * as UserService from '../../services/UserService'
import { useMutationHooks } from '../../hook/useMutationHook';
import Loading from '../../components/LoadingComponent/Loading';
import * as Message from '../../components/Message/Message'
import { updateUser } from '../../redux/slides/userSlide'
import { Button, message, Upload } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { getBase64 } from '../../utils';
const ProfilePage = () => {
    const user = useSelector(state => state.user);
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [avatar, setAvatar] = useState("");
    // const mutation = useMutationHooks(
    //     (id, data) => UserService.updateUser(id, data)
    // )
    const mutation = useMutationHooks(
        (data) => {
            const { id, access_token, ...updateData } = data;
            return UserService.updateUser(id, updateData, access_token);
        }
    )
    const dispatch = useDispatch();
    const { data, isPending, isSuccess, isError } = mutation;

    useEffect(() => {
        setEmail(user?.email);
        setName(user?.name);
        setPhone(user?.phone);
        setAddress(user?.address);
        setAvatar(user?.avatar);
    }, [user])

    // useEffect(() => {
    //     if (isSuccess) {
    //         message.success()
    //         handleGetDetailUser(user?.id, user?.access_token)
    //     } else if (isError) {
    //         message.error()
    //     }
    // }, [isSuccess, isError])
    useEffect(() => {
        if (isSuccess) {
            message.success('Cập nhật thông tin thành công!')
            handleGetDetailUser(user?.id, user?.access_token)
        } else if (isError) {
            message.error('Cập nhật thông tin thất bại!')
        }
    }, [isSuccess, isError])

    // const handleGetDetailUser = async (id, token) => {
    //     const res = await UserService.getDetailUser(id, token);
    //     dispatch(UserService.updateUser({ ...res?.data, access_token: token }))
    // }
    const handleGetDetailUser = async (id, token) => {
        try {
            const res = await UserService.getDetailUser(id, token);
            dispatch(updateUser({ ...res?.data, access_token: token }))
        } catch (error) {
            console.log('Get detail user error:', error);
        }
    }

    const handleOnChangeEmail = (value) => {
        setEmail(value);
    }
    const handleOnChangeName = (value) => {
        setName(value);
    }
    const handleOnChangePhone = (value) => {
        setPhone(value);
    }
    const handleOnChangeAddress = (value) => {
        setAddress(value);
    }

    const handleOnChangeAvatar = async ({ fileList }) => {
        const file = fileList[0]
        if (!file.url && !file.preview) {
            file.preview = await getBase64(file.originFileObj)
        }
        setAvatar(file.preview)
    }
    // const handleUpdate = () => {
    //     mutation.mutate(user?.id, { name, email, phone, address, avatar });

    // }

    const handleUpdate = () => {
        mutation.mutate({
            id: user?.id,
            access_token: user?.access_token,
            name,
            email,
            phone,
            address,
            avatar
        });
    }
    return (
        <div style={{ width: '1270px', margin: '0 auto', height: '500px' }}>
            <wrapperHeader>Thông tin người dùng</wrapperHeader>
            <Loading isLoading={isPending}>
                <WrapContentProfile>
                    <WrapperInput>
                        <WrapperLabel htmlFor="name">Name</WrapperLabel>
                        <InputForm style={{ width: '300px' }} id="name" value={name} onChange={handleOnChangeName} />
                        <ButtonComponent
                            onClick={handleUpdate}
                            size={40}
                            styleButton={{
                                height: '30px',
                                width: 'fit-content',
                                borderRadius: '4px',
                                padding: '2px 6px 6px'
                            }}
                            textButton={"Cập nhật"}
                            styleTextButton={{ color: 'rgb(26, 148, 255)', fontSize: '15px', fontWeight: '700' }}
                        />
                    </WrapperInput>
                    <WrapperInput>
                        <WrapperLabel htmlFor="email">Email</WrapperLabel>
                        <InputForm style={{ width: '300px' }} id="email" value={email} onChange={handleOnChangeEmail} />
                        <ButtonComponent
                            onClick={handleUpdate}
                            size={40}
                            styleButton={{
                                height: '30px',
                                width: 'fit-content',
                                borderRadius: '4px',
                                padding: '2px 6px 6px'
                            }}
                            textButton={"Cập nhật"}
                            styleTextButton={{ color: 'rgb(26, 148, 255)', fontSize: '15px', fontWeight: '700' }}
                        />
                    </WrapperInput>
                    <WrapperInput>
                        <WrapperLabel htmlFor="phone">Phone</WrapperLabel>
                        <InputForm style={{ width: '300px' }} id="phone" value={phone} onChange={handleOnChangePhone} />
                        <ButtonComponent
                            onClick={handleUpdate}
                            size={40}
                            styleButton={{
                                height: '30px',
                                width: 'fit-content',
                                borderRadius: '4px',
                                padding: '2px 6px 6px'
                            }}
                            textButton={"Cập nhật"}
                            styleTextButton={{ color: 'rgb(26, 148, 255)', fontSize: '15px', fontWeight: '700' }}
                        />
                    </WrapperInput>
                    <WrapperInput>
                        <WrapperLabel htmlFor="avatar">Avatar</WrapperLabel>
                        <WrapperUploadFile onChange={handleOnChangeAvatar} maxCount={1} beforeUpload={() => false}>
                            <Button icon={<UploadOutlined />}>chọn ảnh</Button>
                        </WrapperUploadFile>
                        {avatar && (
                            <img src={avatar} style={{
                                height: '60px',
                                width: '60px',
                                borderRadius: '50%',
                                objectFit: 'cover',
                            }} alt="avatar" />
                        )}
                        {/* <InputForm style={{ width: '300px' }} id="avatar" value={avatar} onChange={handleOnChangeAvatar} /> */}
                        <ButtonComponent
                            onClick={handleUpdate}
                            size={40}
                            styleButton={{
                                height: '30px',
                                width: 'fit-content',
                                borderRadius: '4px',
                                padding: '2px 6px 6px'
                            }}
                            textButton={"Cập nhật"}
                            styleTextButton={{ color: 'rgb(26, 148, 255)', fontSize: '15px', fontWeight: '700' }}
                        />
                    </WrapperInput>
                    <WrapperInput>
                        <WrapperLabel htmlFor="address">Address</WrapperLabel>
                        <InputForm style={{ width: '300px' }} id="address" value={address} onChange={handleOnChangeAddress} />
                        <ButtonComponent
                            onClick={handleUpdate}
                            size={40}
                            styleButton={{
                                height: '30px',
                                width: 'fit-content',
                                borderRadius: '4px',
                                padding: '2px 6px 6px'
                            }}
                            textButton={"Cập nhật"}
                            styleTextButton={{ color: 'rgb(26, 148, 255)', fontSize: '15px', fontWeight: '700' }}
                        />
                    </WrapperInput>
                </WrapContentProfile>
            </Loading>
        </div>
    )
}

export default ProfilePage