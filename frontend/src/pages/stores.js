import { useEffect, useState } from 'react';
import axios from 'axios';

function Stores() {
  const [stores, setStores] = useState([]);

  const fetchStores = async () => {
    const res = await axios.get('http://localhost:5000/stores', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    });

    setStores(res.data);
  };

  const rateStore = async (store_id, rating) => {
    await axios.post('http://localhost:5000/ratings', {
      store_id,
      rating
    }, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    });

    fetchStores();
  };

  useEffect(() => {
    fetchStores();
  }, []);

  return (
    <div>
      <h2>Stores</h2>

      {stores.map(store => (
        <div key={store.id} style={{ border: '1px solid black', margin: 10 }}>
          <h3>{store.name}</h3>
          <p>{store.address}</p>
          <p>Average Rating: {store.average_rating}</p>

          <button onClick={() => rateStore(store.id, 1)}>1</button>
          <button onClick={() => rateStore(store.id, 2)}>2</button>
          <button onClick={() => rateStore(store.id, 3)}>3</button>
          <button onClick={() => rateStore(store.id, 4)}>4</button>
          <button onClick={() => rateStore(store.id, 5)}>5</button>
        </div>
      ))}
    </div>
  );
}

export default Stores;