import { useState} from "react";


const users = [
    {name: 'John', age: 25},
    {name: 'Jane', age: 26},
    {name: 'Bob', age: 27},
]

const UserSearch: React.FC = () => {

const [name, setName] = useState<string>('');
const [user, setUser] = useState<{name: string, age: number} | undefined>();

 const ClickMe = () => {
   const foundUser = users.find((user) => {
       return user.name === name;
   });

   setUser(foundUser);
}

    return (<div>
            User Search

            <input value={name} onChange={(e) => setName(e.target.value)}/>
            <button onClick={ClickMe}>Find User</button>

            <div>{user && user.name}</div>
            <div>{user && user.age}</div>
    </div>
    );
};

export default UserSearch;