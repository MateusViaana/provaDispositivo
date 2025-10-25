import axios from "axios";

// Use o IP da sua máquina na rede local se for testar em dispositivo real
const API_BASE_URL = "http://localhost:4000";

const api = axios.create({ baseURL: API_BASE_URL });

export const login = async (username, password) => {
    console.log("Iniciando login para o usuário:", username);
    const response = await api.post("/users/login", { username, password });
    console.log("Resposta do login:", response.data);
    return response.data;
};

export const register = async (username, password) => {
    console.log("Iniciando registro para o usuário:", username);
    const response = await api.post("/users/register", { username, password });
    console.log("Resposta do registro:", response.data);
    return response.data;
};

export const getItems = async (token) => {
    console.log("Obtendo itens com o token:", token);
    const response = await api.get("/items", { headers: { Authorization: `Bearer ${token}` } });
    console.log("Itens obtidos:", response.data);
    return response.data;
};

export const getItemById = async (id, token) => {
    console.log(`Obtendo item com ID: ${id} e token: ${token}`);
    const response = await api.get(`/items/${id}`, { headers: { Authorization: `Bearer ${token}` } });
    console.log("Item obtido:", response.data);
    return response.data;
};

export const createItem = async (name, token) => {
    console.log("Criando item com nome:", name);
    const response = await api.post("/items", { name }, { headers: { Authorization: `Bearer ${token}` } });
    console.log("Item criado:", response.data);
    return response.data;
};

export const updateItem = async (id, name, token) => {
    console.log(`Atualizando item com ID: ${id} para o novo nome: ${name}`);
    const response = await api.put(`/items/${id}`, { name }, { headers: { Authorization: `Bearer ${token}` } });
    console.log("Item atualizado:", response.data);
    return response.data;
};

export const deleteItem = async (id, token) => {
    console.log(`Deletando item com ID: ${id}`);
    const response = await api.delete(`/items/${id}`, { headers: { Authorization: `Bearer ${token}` } });
    console.log("Item deletado:", response.data);
    return response.data;
};

export default api;
