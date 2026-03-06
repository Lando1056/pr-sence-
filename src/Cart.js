import React from 'react';
import { useCart } from 'react-use-cart';

const Cart = () => {
    const { 
            isEmpty,
            totalUniqueItems,
            items,
            totalItems,
            cartTotal,
            updateItemQuantity,
            removeItem,
            emptyCart,
    } = useCart();
    if (isEmpty) return <h1 className='text-center'>Votre liste est vide</h1>
    return (
        <section className='py-4 container'>
            <div className='row justify-content-center'>
                <div className='col-18'>
                    <h5>Panier ({ totalUniqueItems}) Liste total: ({totalItems})</h5>
                    <table className='table table-ligth table-hover m-0'>
                        <tbody>
                            {items.map((item, index) =>{ 
                                return( 
                                    <tr>
                                        <td>
                                            <img src={item.img} style={{height:'2rem'}} alt='' />
                                        </td>
                                        <td>{item.title}</td>
                                        <td>{item.price}</td>
                                        <td>Quantites: ({item.quantity})</td>
                                        <td className='ml-6'>
                                            <button 
                                                className='btn btn-dark ms-2'
                                                onClick={() => updateItemQuantity(item.id, item.quantity - 1)}
                                            >-</button>
                                            <button 
                                                className='btn btn-dark ms-2'
                                                onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
                                            >+</button>
                                            <button 
                                                className='btn btn-danger ms-2'
                                                onClick={()=>removeItem(item.id)}
                                                >Suprimer liste</button>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>

                <div className='col-auto ms-auto'>
                    <h2>Prix total: {cartTotal} $</h2>
                </div>
                <div className='col-auto'>
                    <button 
                        className='btn  btn-danger m-2'
                        onClick={() => emptyCart()}
                    >Suprimer votre panier</button>
                    <button className='btn btn-primary'>Acheter maintenant</button>
                </div>
            </div>
        </section>
    );
};

export default Cart;