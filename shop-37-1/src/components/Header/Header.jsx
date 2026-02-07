import './header.scss';
import { Link } from 'react-router-dom';
import { categoryStore } from '../../store/store';
import { cartStore } from '../../store/store';

export const totalSum = (carts) => {
  return carts.reduce((acc, obj) => {
    return acc + obj.count;
  }, 0);
};

const Header = () => {
    const categories = categoryStore((s) => s.categories);
    const carts = cartStore((s) => s.cartList);

    const total = totalSum(carts) < 1 ? null : totalSum(carts) > 9 ? "9+" : totalSum(carts);
    
    return (
        <header className='header'>
            <div className="container header-container">
                <h1 className="header-logo"><Link to={'/'}>SHOP</Link></h1>

                <nav className="header-nav">
                    <Link to={'/'} className='header-nav-link'>home</Link>
                    {
                        categories.map(item => {
                           return <Link
                                key={item}
                                to={`/category/${item}`}
                                className='header-nav-link'
                            >{item}</Link>
                        })
                    }
                    <Link to={'/cart'} className='header-nav-link'>cart{total && <span className='header-nav-link__total'>{total}</span>}</Link>
                </nav>
            </div>
        </header>
    );
}

export default Header;
