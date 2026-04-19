<script>
    // nothing here yet
    let todoList = $state([]);
    let newTask = $state("");

    const addTodo = () => {
        todoList.push({
            id: todoList.length + 1,
            text: newTask,
            done: false,
        });
        newTask = "";
    };

    const markDone = (id) => {
        const foundTodo = todoList.find((todo) => todo.id === id);
        foundTodo.done = true;
    };
</script>

<h1>Todos</h1>
<input type="text" bind:value={newTask} />
<button onclick={addTodo}>Add</button>

<h2>Pending</h2>
<ul>
    {#each todoList.filter((data) => !data.done) as todo}
        <li>
            {todo.text}
            <button onclick={() => markDone(todo.id)}>Mark done</button>
        </li>
    {/each}
</ul>

<h2>Completed</h2>
<ul>
    {#each todoList.filter((data) => data.done) as todo}
        <li>
            {todo.text}
        </li>
    {/each}
</ul>
