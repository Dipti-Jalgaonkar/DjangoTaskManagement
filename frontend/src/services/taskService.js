import api from "./api";

export const getTasks = async () => {
    const response = await api.get("tasks/get/");
    return response.data;
};

export const getCount = async () => {
    const response = api.get("tasks/taskCount/");
    return response.data;
};
