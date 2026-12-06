import { employeesApi } from "@/shared/api";
import { useAsync } from "@/shared/lib";

export const useEmployees = () => useAsync(() => employeesApi.getList(), []);

export const useEmployee = (id: string) => useAsync(() => employeesApi.getById(id), [id]);
