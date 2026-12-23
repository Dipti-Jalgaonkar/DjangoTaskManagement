import api from "./api";

export const getTasks = async () => {
    const response = await api.get("tasks/get/");
    return response.data;
};
