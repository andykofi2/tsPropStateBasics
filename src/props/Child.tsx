
interface ChildProps {
    color: string;
    onClick: () => void;
}

// different ways of defining props
export const Child = ({ color, onClick}: ChildProps) => {
    return <div>
        { color }
        <button onClick={onClick}>Click me</button>
    </div>
}

export const ChildFC: React.FC<ChildProps> = ({ color, onClick}, children) => {
    return <div>
        { color }
        { children}
        <button onClick={onClick}>Click me</button>
    </div>
}
