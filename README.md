
```mermaid
graph TD;
    App["App<br/>Root component<br/>Wraps ThemeProvider + Layout + Routes"]
    
    Layout["Layout<br/>Navigation + Theme toggle<br/>Renders AppRoutes"]
    
    ThemeProvider["ThemeProvider<br/>Redux theme slice<br/>MUI + Tailwind theme sync"]
    
    Routes["AppRoutes<br/>React Router<br/>Home / Lab2 / Lab3 / TodoMUIPage"]
    
    TodoPage["TodoMUIPage (Lab4)<br/>Main todo app<br/>MUI ThemeProvider + Components"]
    
    ReduxStore["Redux Store<br/>themeSlice + todosSlice<br/>Global state management"]
    
    useReduxTodos["useReduxTodos (hook)<br/>Connects to todosSlice<br/>Fetch API + pagination + search + CRUD"]
    
    TodosSlice["todosSlice<br/>State: todos[], loading, error, page, limit, search<br/>Actions: CRUD + pagination + fetchTodos thunk"]
    
    ThemeSlice["themeSlice<br/>State: mode (light/dark)<br/>Action: toggleTheme"]
    
    TodoHeader["TodoHeader<br/>App title + description"]
    
    TodoForm["TodoForm (MUI)<br/>Add task + search input"]
    
    TodoPagination["TodoPaginationBar (MUI)<br/>Page controls + limit selector"]
    
    TodoListMUI["TodoListMUI (MUI)<br/>Renders TaskItem list<br/>Loading/error states"]
    
    TaskItem["TaskItem (MUI)<br/>Single todo item<br/>Edit mode + checkbox + buttons"]
    
    %% App structure
    App --> ThemeProvider
    ThemeProvider --> Layout
    Layout --> Routes
    Routes --> TodoPage
    
    %% Redux flow
    TodoPage -.->|"useSelector(useReduxTodos)"| ReduxStore
    TodoPage -.->|"dispatch(actions)"| ReduxStore
    ReduxStore --> TodosSlice
    ReduxStore --> ThemeSlice
    
    %% TodoPage components
    TodoPage --> TodoHeader
    TodoPage --> TodoForm
    TodoPage --> TodoPagination
    TodoPage --> TodoListMUI
    
    %% Data flow
    useReduxTodos -.->|"todos, callbacks"| TodoPage
    TodoForm -.->|"handleAddTodo, handleSearchChange"| useReduxTodos
    TodoPagination -.->|"goNext/Prev, setLimit"| useReduxTodos
    TodoListMUI --> TaskItem
    TaskItem -.->|"toggle/delete/edit"| useReduxTodos
    
    %% Other labs (simplified)
    Routes --> Lab2["Lab2<br/>Profile cards<br/>Pure components"]
    Routes --> Lab3["Lab3<br/>Basic todo<br/>useState only"]
    Routes --> Home["Home<br/>Portfolio landing<br/>Static content"]
    
    style App fill:#e1f5fe
    style ReduxStore fill:#f3e5f5
    style TodoPage fill:#e8f5e8
    style useReduxTodos fill:#fff3e0
```
