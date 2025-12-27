import UserList from "./components/UserList";
import CustomerPage from "./pages/Customer";
import CreateUser from "./pages/CreateUser";
import UserManager from "./pages/UserManager";
import UserFetcher from "./pages/UserFetch";
import UserRetryPage from "./pages/UserRetryPage";
import UserListPage from "./pages/UserListPage";
import ProductPage from "./pages/ProducePage";
import ImageGallery from "./pages/ImageGallery";

const App = () => {
  return (
    <div>
      <UserList />
      <CustomerPage/>
      <CreateUser/>
      <UserManager/>
      <UserFetcher/>
      <UserRetryPage/>
      <UserListPage/>
      <ProductPage/>
      <ImageGallery/>
    </div>
  );
};

export default App;

