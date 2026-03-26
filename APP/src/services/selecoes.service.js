import { GET, POST, PUT, DELETE } from "./http.js";
import { routes } from "../config/routes.js";

export const getSelecoes = async () => {
    return await GET(routes.selecoes);
};

export const getSelecao = async (id) => {
    return await GET(`${routes.selecoes}/${id}`);
};

export const postSelecao = async (data) => {
    return await POST(routes.selecoes, data);
};

export const putSelecao = async (id, data) => {
    return await PUT(`${routes.selecoes}/${id}`, data);
};

export const deleteSelecao = async (id) => {
    return await DELETE(`${routes.selecoes}/${id}`);
};