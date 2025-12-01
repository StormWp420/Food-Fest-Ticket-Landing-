import { createStore } from 'vuex'

const store = createStore({
    // state stores application data
    state: {
        // example state data
        todos: [
            { text: 'Hello Storm', completed: false },
            { text: 'This is your Store talking to you', completed: false }
        ]
    },

    // getters are used to access state data
    getters: {
        // example getter to get all todos
        allTodos: (state) => {
            return state.todos
        }
    },

    // mutations are used to change state data
    // they must be synchronous
    mutations: {
        // example mutation to add a todo
        addTodo: (state, todo) => {
            state.todos.push(todo)
        }
    },

    // actions are used to perform async operations
    actions: {
        // example action to fetch todos from an API
        fetchTodos: async ({ commit }) => {
            try {
                const response = await fetch('https://api.example.com/todos')
                const data = await response.json()

                // commit fetched todos
                data.forEach(todo => {
                    commit('addTodo', todo)
                })
            } catch (err) {
                console.error('Failed to fetch todos:', err)
            }
        }
    }
})

export default store