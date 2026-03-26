const dominio = window.location.origin;
const port = "3000";

export const baseUrl = `${dominio.replace(/:\d+$/, "")}:${port}`;