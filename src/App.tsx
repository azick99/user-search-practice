import { useState } from 'react';

type Role = 'engineer' | 'designer' | 'manager';

type User = {
  id: number;
  name: string;
  role: Role;
  department: string;
};

const USERS: User[] = [
  { id: 1, name: 'Anna Kowalska', role: 'engineer', department: 'Payments' },
  { id: 2, name: 'Piotr Nowak', role: 'manager', department: 'Search' },
  { id: 3, name: 'Marta Wiśniewska', role: 'designer', department: 'Growth' },
  { id: 4, name: 'Tomasz Wójcik', role: 'engineer', department: 'Payments' },
  { id: 5, name: 'Karolina Dąbrowska', role: 'designer', department: 'Search' },
  { id: 6, name: 'Marek Lewandowski', role: 'manager', department: 'Growth' },
  { id: 7, name: 'Zofia Kamińska', role: 'engineer', department: 'Search' },
];

const ROLES = ['all', 'engineer', 'designer', 'manager'] as const;
type RoleFilter = 'all' | Role;

function App() {
  const [selectRole, setSelectRole] = useState<RoleFilter>('all');
  const [searchInput, setSearchInput] = useState('');
  const [favourites, setFavourites] = useState<Set<number>>(new Set());

  // ✅ derived — no useEffect needed
  const filteredUsers = USERS.filter(
    (u) => selectRole === 'all' || u.role === selectRole
  ).filter((u) => u.name.toLowerCase().includes(searchInput.toLowerCase()));

  // ✅ derived — favourited users
  const favouriteUsers = USERS.filter((u) => favourites.has(u.id));

  const handleToggle = (id: number) => {
    setFavourites((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div>
      {/* ✅ Favourites Section */}
      {favouriteUsers.length > 0 && (
        <div>
          <h2>Favourites</h2>
          {favouriteUsers.map((u) => (
            <p key={u.id}>{u.name}</p>
          ))}
        </div>
      )}

      {/* ✅ Role Filter Buttons */}
      <div>
        {ROLES.map((role) => (
          <button
            key={role}
            onClick={() => setSelectRole(role)}
            style={{
              fontWeight: selectRole === role ? 'bold' : 'normal',
            }}
          >
            {role.charAt(0).toUpperCase() + role.slice(1)}
          </button>
        ))}
      </div>

      {/* ✅ Search Input */}
      <input
        type="text"
        value={searchInput}
        placeholder="Search by name..."
        onChange={(e) => setSearchInput(e.target.value)}
      />

      {/* ✅ Result Count */}
      <p>
        Showing {filteredUsers.length} of {USERS.length} users
      </p>

      {/* ✅ User List */}
      {filteredUsers.length === 0 ? (
        <p>No users found</p>
      ) : (
        filteredUsers.map((user) => (
          <div key={user.id}>
            <ul>
              <li>{user.name}</li>
              <li>{user.role}</li>
              <li>{user.department}</li>
            </ul>
            <button onClick={() => handleToggle(user.id)}>
              {favourites.has(user.id) ? 'Unfavourite' : 'Favourite'}
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;
