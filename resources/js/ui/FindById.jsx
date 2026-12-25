import Input from "@/ui/Input";
import Row from "@/ui/Row";
import Select from "@/ui/Select";
import { useForm } from "@inertiajs/react";
import { useEffect } from "react";
import styled from "styled-components";

const StyledFind = styled.div`
    border: none;
`;

const Form = styled.form`
    display: flex;
    gap: 1rem;
    width: 40rem;
`;

function FindById({ group }) {
    const { data, setData, get } = useForm({
        search: "",
    });

    useEffect(() => {
        const timeout = setTimeout(() => {
            if (group === "project") {
                get(route("project.index"), {
                    preserveState: true,
                    replace: true,
                });
            }
            if (group === "studentL") {
                get(route("library.index"), {
                    preserveState: true,
                    replace: true,
                });
            }
            if (group === "partner") {
                get(route("partner.index"), {
                    preserveState: true,
                    replace: true,
                });
            }
            if (group === "diary") {
                get(route("diary.index"), {
                    preserveState: true,
                    replace: true,
                });
            }
        }, 200);
        return () => clearTimeout(timeout);
    }, [data.search]);

    return (
        <StyledFind>
            <Form>
                <Input
                    type="text"
                    placeholder={
                        group === "time"
                            ? "Search by Time"
                            : "Search by ID or Name"
                    }
                    onChange={(e) => {
                        setData("search", e.target.value);
                    }}
                />
            </Form>
        </StyledFind>
    );
}

export default FindById;
