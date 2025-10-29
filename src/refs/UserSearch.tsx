import { useState, useRef, useEffect} from "react";


const users = [
    {name: 'John', age: 25},
    {name: 'Jane', age: 26},
    {name: 'Bob', age: 27},
]

const UserSearch: React.FC = () => {

 const inputRef = useRef<HTMLInputElement | null>(null);

const [name, setName] = useState<string>('');
const [user, setUser] = useState<{name: string, age: number} | undefined>();

    useEffect(() => {
        if(!inputRef.current) return;
        inputRef.current.focus();
    }, []);

 const ClickMe = () => {
   const foundUser = users.find((user) => {
       return user.name === name;
   });

   setUser(foundUser);
}

    return (<div>
            User Search

            <input ref={inputRef} value={name} onChange={(e) => setName(e.target.value)}/>
            <button onClick={ClickMe}>Find User</button>

            <div>{user && user.name}</div>
            <div>{user && user.age}</div>
    </div>
    );
};

export default UserSearch;