import Card from "../../shared/components/card";
import Spacer from "../../shared/components/Spacer";
import UserForm from "./components/form";
import { UsersList } from "./components/UsersList";
import { useUsers } from "./hooks/useUsers";

export default function UsersPage() {
    const { users, loading, error } = useUsers();

    return (
        <Card title="Utenti">
            <UserForm />
            <Spacer y={20} />
            <UsersList users={users} loading={loading} error={error} />
        </Card>
    );
}
