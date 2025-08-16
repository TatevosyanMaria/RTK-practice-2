import { memo, useState } from 'react';
import { type User, type UserId } from './users.slice';
import { useNavigate } from 'react-router-dom';
import { usersApi } from './api';
import { useMemo } from 'react';

export function UsersList() {
  const [sortType, setSortType] = useState<'asc' | 'desc'>('asc');

  const { data: users, isLoading } = usersApi.useGetUsersQuery();

  const sortedUsers = useMemo(() => {
    const dir = sortType === 'asc' ? 1 : -1;
    const toNum = (id: UserId) => Number.parseInt(id.slice(4), 10);

    return [...(users ?? [])].sort((a, b) => (toNum(a.id) - toNum(b.id)) * dir);
  }, [users, sortType]);

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="flex flex-col items-center">
      <div className="flex flex-col items-center justify-between">
        <div className="flex flex-row items-center">
          <button
            onClick={() => setSortType('asc')}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Asc
          </button>
          <button
            onClick={() => setSortType('desc')}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mx-2"
          >
            Desc
          </button>
        </div>
        <ul className="list-none">
          {sortedUsers.map((user) => (
            <UserListItem user={user} key={user.id} />
          ))}
        </ul>
      </div>
    </div>
  );
}

const UserListItem = memo(function UserListItem({ user }: { user: User }) {
  const navigate = useNavigate();

  const handleUserClick = () => {
    navigate(user.id, { relative: 'path' });
  };

  if (!user) return <li className="py-2">Загрузка...</li>;

  return (
    <li key={user.id} className="py-2" onClick={handleUserClick}>
      <span className="hover:underline cursor-pointer">{user.name}</span>
    </li>
  );
});
