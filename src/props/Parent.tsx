import React from "react";

import  { Child, ChildFC} from './Child'

const Parent = () => {
    return (
        <Child color='red' onClick={() => console.log('clicked')}/>

       );
};

export default Parent;