// //---------------------------------------------------------------------------------------
// import React, { use, useEffect, useState } from 'react';
// import { WrapperHeader } from './style';
// import { Button, Form, Modal } from 'antd';
// import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
// import TableComponent from '../TableComponent/TableComponent';
// import InputComponent from '../InputComponent/InputComponent';
// import { WrapperUploadFile } from './style';
// import { getBase64 } from '../../utils';
// import * as ProductService from '../../services/ProductService';
// import { useMutationHooks } from '../../hook/useMutationHook';
// import Loading from '../LoadingComponent/Loading';
// import * as message from '../../components/Message/Message';
// import { useQuery } from '@tanstack/react-query';
// import DrawerComponent from '../DrawerComponent/DrawerComponent';
// import { useSelector } from 'react-redux';

// const AdminProduct = () => {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [rowSelected, setRowSelected] = useState('');
//   const [isOpenDrawer, setIsOpenDrawer] = useState(false);
//   const user = useSelector((state) => state?.user)
//   const [isPendingUpdate, setIsPendingUpdate] = useState(false);

//   const [form] = Form.useForm();

//   const [stateProductDetails, setStateProductDetails] = useState({
//     name: '',
//     price: '',
//     description: '',
//     rating: '',
//     image: '',
//     type: '',
//     countInStock: ''
//   });

//   const mutation = useMutationHooks(
//     (data) => ProductService.createProduct(data)
//   );

//   const getAllProducts = async () => {
//     const res = await ProductService.getAllProduct();
//     return res;
//   };

//   const mutationUpdate = useMutationHooks(
//     (data) => {
//       console.log('data', data)
//       const { id, token, ...rests } = data;
//       const res = ProductService.updateProduct({
//         id,
//         token,
//         ...rests
//       });
//       return res;
//     }
//   );

//   const { data, isPending, isSuccess, isError } = mutation;

//   const fetchGetDetailsProduct = async (rowSelected) => {
//     const res = await ProductService.getDetailsProduct(rowSelected)
//     if (res?.data) {
//       setStateProductDetails({
//         name: res?.data?.name,
//         price: res?.data?.price,
//         description: res?.data?.description,
//         rating: res?.data?.rating,
//         image: res?.data?.image,
//         type: res?.data?.type,
//         countInStock: res?.data?.countInStock
//       })
//       setIsPendingUpdate(false);
//     }
//   }

//   useEffect(() => {
//     form.setFieldsValue(stateProductDetails)
//   }, [form, stateProductDetails])

//   useEffect(() => {
//     if (rowSelected) {
//       fetchGetDetailsProduct(rowSelected)
//     }
//   }, [rowSelected])

//   console.log("stateProductDetails", stateProductDetails);

//   const handleDetailsProduct = () => {
//     if (rowSelected) {
//       setIsPendingUpdate(true);
//       fetchGetDetailsProduct()
//     }
//     setIsOpenDrawer(true)
//   }

//   const { data: dataUpdated, isLoading: isLoadingUpdated, isSuccess: isSuccessUpdated, isError: isErrorUpdated } = mutationUpdate;
//   console.log("dataUpdated", dataUpdated);
//   const { isLoading: isLoadingProducts, data: products } = useQuery({ queryKey: ['products'], queryFn: getAllProducts });
//   const renderAction = () => {
//     return (
//       <div>
//         <DeleteOutlined style={{ color: 'red', fontSize: '30px', cursor: 'pointer' }} />
//         <EditOutlined style={{ color: 'blue', fontSize: '30px', cursor: 'pointer' }} onClick={handleDetailsProduct} />
//       </div>
//     )
//   }
//   const columns = [
//     {
//       title: 'Name',
//       dataIndex: 'name',
//       render: (text) => <a>{text}</a>,
//     },
//     {
//       title: 'Price',
//       dataIndex: 'price',
//     },
//     {
//       title: 'Rating',
//       dataIndex: 'rating',
//     },
//     {
//       title: 'Type',
//       dataIndex: 'type',
//     },
//     {
//       title: 'Action',
//       dataIndex: 'action',
//       render: renderAction
//     },
//   ];

//   const dataTable = products?.data?.length && products?.data?.map((product) => {
//     return { ...product, key: product.id };
//   })
//   useEffect(() => {
//     if (isSuccess && data?.status === "OK") {
//       message.success("Tạo sản phẩm thành công");
//       handleCancel();
//     } else if (isError) {
//       message.error("Tạo sản phẩm thất bại");
//     }
//     // eslint-disable-next-line
//   }, [isSuccess, isError]);

//   useEffect(() => {
//     if (isSuccessUpdated && dataUpdated?.status === "OK") {
//       message.success("Cập nhật sản phẩm thành công");
//       handleCancel();
//     } else if (isErrorUpdated) {
//       message.error("Cập nhật sản phẩm thất bại");
//     }
//     // eslint-disable-next-line
//   }, [isSuccessUpdated, isErrorUpdated]);


//   const handleCancel = () => {
//     setIsModalOpen(false);
//     form.resetFields();
//   };

//   const onFinish = (values) => {
//     mutation.mutate(values);
//     console.log("finished", values);
//   };

//   const handleOnChangeAvatar = async ({ fileList }) => {
//     const file = fileList[0];
//     if (file && !file.url && !file.preview) {
//       file.preview = await getBase64(file.originFileObj);
//     }
//     form.setFieldsValue({ image: file?.preview });
//   };

//   const handleOnChangeAvatarDetails = async ({ fileList }) => {
//     const file = fileList[0];
//     if (!file.url && !file.preview) {
//       file.preview = await getBase64(file.originFileObj);
//     }
//     setStateProductDetails({
//       ...stateProductDetails,
//       image: file.preview
//     });
//   };

//   const handleOnChangeDetails = (e) => {
//     console.log('Check', e.target.name, e.target.value);
//     setStateProductDetails({
//       ...stateProductDetails,
//       [e.target.name]: e.target.value
//     });
//   };

//   const onUpdateProduct = async () => {
//     mutationUpdate.mutate({ id: rowSelected, token: user.accessToken, stateProductDetails });
//   }

//   return (
//     <div>
//       <WrapperHeader>Quản lý sản phẩm</WrapperHeader>
//       <div style={{ marginTop: '20px' }}>
//         <Button
//           style={{ height: '150px', width: '150px', borderRadius: '6px', borderStyle: 'dashed' }}
//           onClick={() => setIsModalOpen(true)}
//         >
//           <PlusOutlined style={{ fontSize: '60px' }} />
//         </Button>
//       </div>
//       <div style={{ marginTop: '20px' }}>
//         <TableComponent columns={columns} isLoading={isLoadingProducts} data={dataTable} onRow={(record, rowIndex) => {
//           return {
//             onClick: event => {
//               setRowSelected(record._id);
//             }
//           };
//         }} />
//       </div>
//       <Modal title="Tạo sản phẩm" open={isModalOpen} onCancel={handleCancel} footer={null}>
//         <Loading isLoading={isPending}>
//           <Form
//             form={form}
//             name="basic"
//             labelCol={{ span: 6 }}
//             wrapperCol={{ span: 18 }}
//             onFinish={onFinish}
//             autoComplete="off"
//           >
//             <Form.Item
//               label="Name"
//               name="name"
//               rules={[{ required: true, message: 'Please input your name!' }]}
//             >
//               <InputComponent placeholder="Nhập tên sản phẩm" />
//             </Form.Item>

//             <Form.Item
//               label="Type"
//               name="type"
//               rules={[{ required: true, message: 'Please input your type!' }]}
//             >
//               <InputComponent placeholder="Nhập loại sản phẩm" />
//             </Form.Item>

//             <Form.Item
//               label="Count inStock"
//               name="countInStock"
//               rules={[{ required: true, message: 'Please input your count inStock!' }]}
//             >
//               <InputComponent placeholder="Nhập số lượng" />
//             </Form.Item>

//             <Form.Item
//               label="Price"
//               name="price"
//               rules={[{ required: true, message: 'Please input your price!' }]}
//             >
//               <InputComponent placeholder="Nhập giá" />
//             </Form.Item>

//             <Form.Item
//               label="Rating"
//               name="rating"
//               rules={[{ required: true, message: 'Please input your rating!' }]}
//             >
//               <InputComponent placeholder="Nhập rating" />
//             </Form.Item>

//             <Form.Item
//               label="Description"
//               name="description"
//               rules={[{ required: true, message: 'Please input your description!' }]}
//             >
//               <InputComponent placeholder="Nhập mô tả" />
//             </Form.Item>

//             <Form.Item
//               label="Image"
//               name="image"
//               rules={[{ required: true, message: 'Please input your image!' }]}
//             >
//               <WrapperUploadFile onChange={handleOnChangeAvatar} maxCount={1} beforeUpload={() => false}>
//                 <Button>chọn ảnh</Button>
//                 {form.getFieldValue('image') && (
//                   <img
//                     src={form.getFieldValue('image')}
//                     style={{
//                       height: '60px',
//                       width: '60px',
//                       borderRadius: '50%',
//                       objectFit: 'cover',
//                       marginLeft: '10px'
//                     }}
//                     alt="avatar"
//                   />
//                 )}
//               </WrapperUploadFile>
//             </Form.Item>

//             <Form.Item wrapperCol={{ offset: 20, span: 16 }}>
//               <Button type="primary" htmlType="submit">
//                 Submit
//               </Button>
//             </Form.Item>
//           </Form>
//         </Loading>
//       </Modal>
//       <DrawerComponent title='chi tiết sản phẩm' isOpen={isOpenDrawer} onClose={() => setIsOpenDrawer(false)} width="90%">
//         <Loading isLoading={isPendingUpdate}>
//           <Form
//             form={form}
//             name="basic"
//             labelCol={{ span: 2 }}
//             wrapperCol={{ span: 22 }}
//             onFinish={onUpdateProduct}
//             autoComplete="off"
//           >
//             <Form.Item
//               label="Name"
//               name="name"
//               rules={[{ required: true, message: 'Please input your name!' }]}
//             >
//               <InputComponent value={stateProductDetails.name} onChange={handleOnChangeDetails} name="name" />
//             </Form.Item>

//             <Form.Item
//               label="Type"
//               name="type"
//               rules={[{ required: true, message: 'Please input your type!' }]}
//             >
//               <InputComponent value={stateProductDetails.type} onChange={handleOnChangeDetails} name="type" />
//             </Form.Item>

//             <Form.Item
//               label="Count inStock"
//               name="countInStock"
//               rules={[{ required: true, message: 'Please input your count inStock!' }]}
//             >
//               <InputComponent value={stateProductDetails.countInStock} onChange={handleOnChangeDetails} name="countInStock" />
//             </Form.Item>

//             <Form.Item
//               label="Price"
//               name="price"
//               rules={[{ required: true, message: 'Please input your price!' }]}
//             >
//               <InputComponent value={stateProductDetails.price} onChange={handleOnChangeDetails} name="price" />
//             </Form.Item>

//             <Form.Item
//               label="Rating"
//               name="rating"
//               rules={[{ required: true, message: 'Please input your rating!' }]}
//             >
//               <InputComponent value={stateProductDetails.rating} onChange={handleOnChangeDetails} name="rating" />
//             </Form.Item>

//             <Form.Item
//               label="Description"
//               name="description"
//               rules={[{ required: true, message: 'Please input your description!' }]}
//             >
//               <InputComponent value={stateProductDetails.description} onChange={handleOnChangeDetails} name="description" />
//             </Form.Item>

//             <Form.Item
//               label="Image"
//               name="image"
//               rules={[{ required: true, message: 'Please input your image!' }]}
//             >
//               <WrapperUploadFile onChange={handleOnChangeAvatarDetails} maxCount={1} beforeUpload={() => false}>
//                 <Button>chọn ảnh</Button>
//                 {form.getFieldValue('image') && (
//                   <img
//                     src={form.getFieldValue('image')}
//                     style={{
//                       height: '60px',
//                       width: '60px',
//                       borderRadius: '50%',
//                       objectFit: 'cover',
//                       marginLeft: '10px'
//                     }}
//                     alt="avatar"
//                   />
//                 )}
//               </WrapperUploadFile>
//             </Form.Item>

//             <Form.Item wrapperCol={{ offset: 20, span: 16 }}>
//               <Button type="primary" htmlType="submit">
//                 Cập nhật
//               </Button>
//             </Form.Item>
//           </Form>
//         </Loading>
//       </DrawerComponent>
//     </div>
//   );
// };

// export default AdminProduct;

import React, { useEffect, useState } from 'react';
import { WrapperHeader } from './style';
import { Button, Form } from 'antd';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import TableComponent from '../TableComponent/TableComponent';
import InputComponent from '../InputComponent/InputComponent';
import { WrapperUploadFile } from './style';
import { getBase64 } from '../../utils';
import * as ProductService from '../../services/ProductService';
import { useMutationHooks } from '../../hook/useMutationHook';
import Loading from '../LoadingComponent/Loading';
import * as message from '../../components/Message/Message';
import { useQuery } from '@tanstack/react-query';
import DrawerComponent from '../DrawerComponent/DrawerComponent';
import { useSelector } from 'react-redux';
import ModalComponent from '../ModalComponent/ModalComponent';

const AdminProduct = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [rowSelected, setRowSelected] = useState('');
  const [isOpenDrawer, setIsOpenDrawer] = useState(false);
  const [isModalOpenDelete, setIsModalOpenDelete] = useState(false);
  const user = useSelector((state) => state?.user);
  const [isPendingUpdate, setIsPendingUpdate] = useState(false);

  const [form] = Form.useForm();
  const [formDrawer] = Form.useForm();

  const [stateProductDetails, setStateProductDetails] = useState({
    name: '',
    price: '',
    description: '',
    rating: '',
    image: '',
    type: '',
    countInStock: ''
  });

  // Query lấy danh sách sản phẩm
  const queryProduct = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const res = await ProductService.getAllProduct();
      return res;
    }
  });
  const { isLoading: isLoadingProducts, data: products } = queryProduct;

  // Mutation xóa sản phẩm
  const mutationDelete = useMutationHooks(
    (data) => {
      const { id, token } = data;
      return ProductService.deleteProduct(id, token);
    }
  );
  const { data: dataDeleted, isLoading: isLoadingDeleted, isSuccess: isSuccessDeleted, isError: isErrorDeleted } = mutationDelete;

  // Sau khi xóa, tự động refetch lại bảng và đóng modal
  useEffect(() => {
    if (isSuccessDeleted && dataDeleted?.status === "OK") {
      message.success("Xóa sản phẩm thành công");
      handleCancelDelete();
      queryProduct.refetch();
    } else if (isErrorDeleted) {
      message.error("Xóa sản phẩm thất bại");
    }
    // eslint-disable-next-line
  }, [isSuccessDeleted, isErrorDeleted]);

  // Xử lý mở modal xác nhận xóa và lưu id sản phẩm
  const renderAction = (record) => (
    <div>
      <DeleteOutlined
        style={{ color: 'red', fontSize: '30px', cursor: 'pointer' }}
        onClick={() => {
          setRowSelected(record._id);
          setIsModalOpenDelete(true);
        }}
      />
      <EditOutlined
        style={{ color: 'blue', fontSize: '30px', cursor: 'pointer', marginLeft: 12 }}
        onClick={() => setRowSelected(record._id)}
      />
    </div>
  );

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      render: (text) => <a>{text}</a>,
    },
    {
      title: 'Price',
      dataIndex: 'price',
    },
    {
      title: 'Rating',
      dataIndex: 'rating',
    },
    {
      title: 'Type',
      dataIndex: 'type',
    },
    {
      title: 'Action',
      dataIndex: 'action',
      render: (_, record) => renderAction(record)
    },
  ];

  const dataTable = products?.data?.length && products?.data?.map((product) => {
    return { ...product, key: product._id };
  });

  // Đóng modal xác nhận xóa và reset rowSelected
  const handleCancelDelete = () => {
    setIsModalOpenDelete(false);
    setRowSelected('');
  };

  // Xác nhận xóa sản phẩm
  const handleDeleteProduct = () => {
    mutationDelete.mutate({ id: rowSelected, token: user?.accessToken });
  };

  return (
    <div>
      <WrapperHeader>Quản lý sản phẩm</WrapperHeader>
      <div style={{ marginTop: '20px' }}>
        <Button
          style={{ height: '150px', width: '150px', borderRadius: '6px', borderStyle: 'dashed' }}
          onClick={() => setIsModalOpen(true)}
        >
          <PlusOutlined style={{ fontSize: '60px' }} />
        </Button>
      </div>
      <div style={{ marginTop: '20px' }}>
        <TableComponent columns={columns} isLoading={isLoadingProducts} data={dataTable} />
      </div>
      <ModalComponent
        title="Xóa sản phẩm"
        open={isModalOpenDelete}
        onCancel={handleCancelDelete}
        onOk={handleDeleteProduct}
      >
        <Loading isLoading={isLoadingDeleted}>
          <div>Bạn có chắc chắn muốn xóa sản phẩm này?</div>
        </Loading>
      </ModalComponent>
    </div>
  );
};

export default AdminProduct;