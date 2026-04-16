import { useEffect, useState } from 'react';
import axios from 'axios';

function Dashboard() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState('');

  const [storeName, setStoreName] = useState('');
  const [storeEmail, setStoreEmail] = useState('');
  const [storeAddress, setStoreAddress] = useState('');

  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');

  // FETCH STORES
  const fetchStores = async (sortBy = 'name', order = 'asc') => {
    const res = await axios.get(
      `http://localhost:5000/stores?sortBy=${sortBy}&order=${order}`,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    setStores(res.data);
  };

  // RATE STORE
  const rateStore = async (store_id, rating) => {
    await axios.post(
      'http://localhost:5000/ratings',
      { store_id, rating },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    fetchStores();
  };

  // ADD STORE
  const addStore = async () => {
    if (!storeName || !storeEmail || !storeAddress) {
      alert("Please fill all fields");
      return;
    }

    await axios.post(
      'http://localhost:5000/stores/add',
      {
        name: storeName,
        email: storeEmail,
        address: storeAddress,
        owner_id: user.id
      },
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    // clear inputs
    setStoreName('');
    setStoreEmail('');
    setStoreAddress('');

    fetchStores();
  };

  // STORE OWNER VIEW
  const fetchOwnerStores = async () => {
    const res = await axios.get(
      'http://localhost:5000/stores/owner',
      { headers: { Authorization: `Bearer ${token}` } }
    );

    alert(JSON.stringify(res.data, null, 2));
  };

  useEffect(() => {
    fetchStores();
    // eslint-disable-next-line
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard</h2>
      <h3>Role: {user?.role}</h3>

      {/* Logout */}
      <button onClick={() => {
        localStorage.clear();
        window.location.reload();
      }}>
        Logout
      </button>

      <hr />

      {/* Search */}
      <input
        placeholder="Search stores..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <br /><br />

      {/* Sorting */}
      <button onClick={() => fetchStores('average_rating', 'asc')}> ASC ↑</button>
      <button onClick={() => fetchStores('average_rating', 'desc')}> DESC ↓</button>

      <hr />

      {/* ADMIN CONTROLS */}
      {user?.role === 'ADMIN' && (
        <>
          <h3>Admin Controls</h3>

          <h4>Add Store</h4>

          <input
            placeholder="Store Name"
            value={storeName}
            onChange={e => setStoreName(e.target.value)}
          />
          <br />

          <input
            placeholder="Store Email"
            value={storeEmail}
            onChange={e => setStoreEmail(e.target.value)}
          />
          <br />

          <input
            placeholder="Store Address"
            value={storeAddress}
            onChange={e => setStoreAddress(e.target.value)}
          />
          <br /><br />

          <button onClick={addStore}>Add Store</button>

          <hr />
        </>
      )}

      {/* STORE OWNER */}
      {user?.role === 'STORE_OWNER' && (
        <>
          <button onClick={fetchOwnerStores}>My Stores</button>
          <hr />
        </>
      )}

      {/* STORE LIST */}
      <h3>Stores</h3>

      {stores
        .filter(s =>
          s.name.toLowerCase().includes(search.toLowerCase())
        )
        .map(store => (
          <div
            key={store.id}
            style={{
              border: '1px solid black',
              margin: 10,
              padding: 10,
              borderRadius: 10
            }}
          >
            <h3>{store.name}</h3>
            <p>{store.address}</p>

            <p>   Average Rating: {Number(store.average_rating).toFixed(1)} </p>
            <p>Your Rating: {store.user_rating || "Not rated"}</p>

            {/* Rating buttons */}
            {[1,2,3,4,5].map(r => (
              <button
                key={r}
                style={{
                  background: store.user_rating === r ? 'green' : 'white',
                  margin: 2
                }}
                onClick={() => rateStore(store.id, r)}
              >
                {r}
              </button>
            ))}
          </div>
        ))}
    </div>
  );
}

export default Dashboard;