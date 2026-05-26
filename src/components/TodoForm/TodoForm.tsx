import { useState, type FormEvent } from 'react';

type TodoFormProps = {
    onAdd: (label: string) => void;
}

export function TodoForm(props: TodoFormProps) {
    const { onAdd } = props;
    const [label, setLabel] = useState('');
    const trimmedLabel = label.trim();

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!trimmedLabel) {
            return;
        }

        onAdd(trimmedLabel);
        setLabel('');
    }

    return (
        <form className="todo-form" onSubmit={handleSubmit}>
            <input
                type="text"
                value={label}
                onChange={(event) => setLabel(event.target.value)}
                placeholder="Напишите новую задачу"
                aria-label="Новая задача"
            />
            <button type="submit" disabled={!trimmedLabel}>Добавить</button>
        </form>
    )
}
