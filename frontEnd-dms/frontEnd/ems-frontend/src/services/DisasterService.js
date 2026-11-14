import axios from "axios";

const REST_API_BASE_URL = "http://localhost:8080/api/employees";

export const getDisasters = () => axios.get(REST_API_BASE_URL);

export const getDisasterById = (id) => axios.get(`${REST_API_BASE_URL}/${id}`);

export const createDisaster = (disaster) => axios.post(REST_API_BASE_URL, disaster);

export const updateDisaster = (id, disaster) => axios.put(`${REST_API_BASE_URL}/${id}`, disaster);

export const deleteDisaster = (id) => axios.delete(`${REST_API_BASE_URL}/${id}`);

// Backward compatibility exports
export const ListEmployees = getDisasters;
export const CreateEmployee = createDisaster;
export const getEmployee = getDisasterById;
export const UpdateEmployee = updateDisaster;
export const deleteEmployee = deleteDisaster;
