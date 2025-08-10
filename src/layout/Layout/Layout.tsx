import { Link, Outlet } from "react-router-dom";
import styles from './Layout.module.css'

interface Props {
  className?: string;
}

export const Layout: React.FC<Props> = () => {
  return (
    <div>
      <div>
        <Link to="/">Меню</Link>
        <Link to="/cart">Корзина</Link>
      </div>
      <div>
        <Outlet />
      </div>
    </div>
  );
};
