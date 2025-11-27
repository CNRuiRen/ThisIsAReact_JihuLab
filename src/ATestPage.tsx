import { FC } from "react";

type Desk = {
    id: string;
    name: string;
    status?: "free" | "occupied";
};

type DeskTableProps = {
    desks?: Desk[];
    onSelect?: (id: string) => void;
};

const defaultDesks: Desk[] = [
    { id: "1", name: "Desk A", status: "free" },
    { id: "2", name: "Desk B", status: "occupied" },
];

const ATestPage: FC<DeskTableProps> = ({ desks = defaultDesks, onSelect }) => {
    return (
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
            <thead>
                <tr>
                    <th style={{ border: "1px solid #ddd", padding: 8 }}>ID</th>
                    <th style={{ border: "1px solid #ddd", padding: 8 }}>Name</th>
                    <th style={{ border: "1px solid #ddd", padding: 8 }}>Status</th>
                    <th style={{ border: "1px solid #ddd", padding: 8 }}>Action</th>
                </tr>
            </thead>
            <tbody>
                {desks.map((desk) => (
                    <tr key={desk.id}>
                        <td style={{ border: "1px solid #ddd", padding: 8 }}>{desk.id}</td>
                        <td style={{ border: "1px solid #ddd", padding: 8 }}>{desk.name}</td>
                        <td style={{ border: "1px solid #ddd", padding: 8 }}>{desk.status}</td>
                        <td style={{ border: "1px solid #ddd", padding: 8 }}>
                            <button onClick={() => onSelect?.(desk.id)}>Select</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default ATestPage;