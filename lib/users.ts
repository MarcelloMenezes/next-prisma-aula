export type User = {
  id: number;
  name: string;
};

let users: User[] = [
  { id: 1, name: "Bruno" },
  { id: 2, name: "Lucas" },
];

export function getUsers() {
  return users;
}

export function getUserById(id: number) {
  const user = users.find((u) => u.id === id);

  return user;
}

export function createUser(name: string) {
  const newUser: User = {
    id: users.length + 1,
    name,
  };

  users.push(newUser);

  return newUser;
}

export function updateUser(id: number, name: string) {
  const index = users.findIndex((u) => u.id === id);

  if (index === -1) {
    return null;
  }

  users[index].name = name;
  return users[index];
}

export function deleteUser(id: number) {
    users = users.filter(user => user.id !== id);
    return true;
}
