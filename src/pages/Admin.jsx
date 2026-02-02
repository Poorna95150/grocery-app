import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const getAuthHeader = () => ({
  Authorization: `Bearer ${localStorage.getItem("token")}`
});

function Admin() {
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: "", price: "", image: "" });
  const [newProduct, setNewProduct] = useState({ name: "", price: "", image: "" });

  const navigate = useNavigate();

  // Protect route
  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
    }
  }, [navigate]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await fetch("http://localhost:5000/products");
    const data = await res.json();
    setProducts(data);
  };

  const addProduct = async () => {
    if (!newProduct.name || !newProduct.price || !newProduct.image) {
      alert("Fill all fields");
      return;
    }

    const res = await fetch("http://localhost:5000/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader()
      },
      body: JSON.stringify(newProduct)
    });

    if (res.status === 401 || res.status === 403) {
      localStorage.removeItem("token");
      navigate("/login");
      return;
    }

    setNewProduct({ name: "", price: "", image: "" });
    fetchProducts();
  };

  const startEdit = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name,
      price: product.price,
      image: product.image
    });
  };

  const saveEdit = async (id) => {
    const res = await fetch(`http://localhost:5000/products/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader()
      },
      body: JSON.stringify(form)
    });

    if (res.status === 401 || res.status === 403) {
      localStorage.removeItem("token");
      navigate("/login");
      return;
    }

    setEditingId(null);
    fetchProducts();
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    const res = await fetch(`http://localhost:5000/products/${id}`, {
      method: "DELETE",
      headers: getAuthHeader()
    });

    if (res.status === 401 || res.status === 403) {
      localStorage.removeItem("token");
      navigate("/login");
      return;
    }

    fetchProducts();
  };

  return (
    <div>
      <h1>Admin Panel</h1>

      <button
        onClick={() => {
          localStorage.removeItem("token");
          navigate("/login");
        }}
      >
        Logout
      </button>

      <h2>Add Product</h2>

      <input
        placeholder="Name"
        value={newProduct.name}
        onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
      />

      <input
        type="number"
        placeholder="Price"
        value={newProduct.price}
        onChange={e => setNewProduct({ ...newProduct, price: e.target.value })}
      />

      <input
        placeholder="Image path"
        value={newProduct.image}
        onChange={e => setNewProduct({ ...newProduct, image: e.target.value })}
      />

      <button onClick={addProduct}>Add Product</button>

      <hr />

      {products.map(product => (
        <div key={product._id}>
          {editingId === product._id ? (
            <>
              <input
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
              />
              <input
                type="number"
                value={form.price}
                onChange={e => setForm({ ...form, price: e.target.value })}
              />
              <input
                value={form.image}
                onChange={e => setForm({ ...form, image: e.target.value })}
              />
              <button onClick={() => saveEdit(product._id)}>Save</button>
              <button onClick={() => setEditingId(null)}>Cancel</button>
            </>
          ) : (
            <>
              <strong>{product.name}</strong> – ${product.price}
              <br />
              <img src={`http://localhost:5000${product.image}`} width="60" />
              <br />
              <button onClick={() => startEdit(product)}>Edit</button>
              <button onClick={() => deleteProduct(product._id)}>Delete</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default Admin;
