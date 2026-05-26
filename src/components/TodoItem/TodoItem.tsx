type TodoItemProps = {
    id: number;
    label: string;
    done: boolean;
    onChange: (id: number) => void;
}

export function TodoItem(props: TodoItemProps) {
    const { id, label, done, onChange } = props;

    function handleChange() {
        onChange(id);
    }

    return (
        <div className={`todo-item ${done ? 'todo-item_done' : ''}`}>
            <input type="checkbox" checked={done} onChange={handleChange} aria-label={label} />
            <span>{label}</span>
        </div>
    )
}
