import Button from "@/ui/Button";
import Form from "@/ui/Form";
import FormRow from "@/ui/FormRow";

import { useForm } from "@inertiajs/react";
import Select from "@/ui/Select";
import styled from "styled-components";
import Label from "@/ui/Label";
import Input from "@/ui/Input";
import AppLayout from "@/ui/AppLayout";
import toast from "react-hot-toast";
import Heading from "@/ui/Heading";
import Row from "@/ui/Row";

const StyledCreateStudent = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
`;

function EditForm({ mainScore, student, teachers, times, subjects }) {
    const { semester, id, chance, score, subject, category, teacher, time } =
        mainScore;

    const { data, setData, put, get, processing, errors } = useForm({
        name: student[0].name,
        id,
        stuid: student[0].id,
        semester,
        chance,
        score,
        subject,
        teacher,
        time,
        category,
        description: semester,
    });
    const semesters = [
        "First Semester",
        "Second Semester",
        "Third Semester",
        "Fouth Semester",
        "Fifth Semester",
    ];
    const categories = ["English", "Science", "Kankor"];

    const chances = ["First Chance", "Second Chance", "Third Chance"];

    function onSubmit(e) {
        e.preventDefault();
        put(route("scores.update", id), {
            onSuccess: () => {
                toast.success("Scores Updated successfully 🎉.");
            },
            onError: () => {
                toast.error("Failed to Update Score 😞");
            },
        });
    }
    return (
        <StyledCreateStudent>
            <Row type="horizontal">
                <Heading as="h1">Edit {student[0].name}'s Score</Heading>
            </Row>
            <Form type="create" method="POST" onSubmit={onSubmit}>
                <div>
                    <FormRow type="student">
                        <Label htmlFor="category"> Category</Label>
                        <Select
                            id="category"
                            aria-label="Default select example"
                            value={data.category}
                            onChange={(e) =>
                                setData("category", e.target.value)
                            }
                        >
                            <option value="" defaultChecked>
                                Category
                            </option>
                            {categories.map((category) => (
                                <option value={category} key={category}>
                                    {category}
                                </option>
                            ))}
                        </Select>
                        {errors.category && (
                            <p className="text-red-600">{errors.category}</p>
                        )}
                    </FormRow>

                    <FormRow type="student">
                        <Label htmlFor="subject">Subject</Label>
                        <Select
                            id="subject"
                            aria-label="Default select example"
                            value={data.subject}
                            onChange={(e) => setData("subject", e.target.value)}
                        >
                            <option value="" defaultChecked>
                                Subject
                            </option>
                            {subjects.map((subject) => (
                                <option
                                    value={subject.title}
                                    key={subject.title}
                                >
                                    {subject.title}
                                </option>
                            ))}
                        </Select>
                        {errors.subject && (
                            <p className="text-red-600">{errors.subject}</p>
                        )}
                    </FormRow>
                    {data.category == "English" ? (
                        <>
                            <FormRow type="student">
                                <Label htmlFor="semester">Semester</Label>
                                <Select
                                    id="semester"
                                    aria-label="Default select example"
                                    value={data.semester}
                                    onChange={(e) =>
                                        setData("semester", e.target.value)
                                    }
                                >
                                    <option value="" defaultChecked>
                                        Semester
                                    </option>
                                    {semesters.map((semester) => (
                                        <option value={semester} key={semester}>
                                            {semester}
                                        </option>
                                    ))}
                                </Select>
                                {errors.semester && (
                                    <p className="text-red-600">
                                        {errors.semester}
                                    </p>
                                )}
                            </FormRow>
                            <FormRow type="student">
                                <Label htmlFor="semester">Chance</Label>
                                <Select
                                    id="chance"
                                    aria-label="Default select example"
                                    value={data.chance}
                                    onChange={(e) =>
                                        setData("chance", e.target.value)
                                    }
                                >
                                    <option value="" defaultChecked>
                                        Chance
                                    </option>
                                    {chances.map((chance) => (
                                        <option value={chance} key={chance}>
                                            {chance}
                                        </option>
                                    ))}
                                </Select>
                                {errors.chance && (
                                    <p className="text-red-600">
                                        {errors.chance}
                                    </p>
                                )}
                            </FormRow>
                        </>
                    ) : (
                        <FormRow type="student">
                            <Label htmlFor="description">Description</Label>
                            <Input
                                type="text"
                                id="description"
                                value={data.description}
                                onChange={(e) =>
                                    setData("description", e.target.value)
                                }
                                placeholder="Description"
                            />
                            {errors.description && (
                                <p className="text-red-600">
                                    {errors.description}
                                </p>
                            )}
                        </FormRow>
                    )}
                </div>
                <div>
                    <FormRow type="student">
                        <Label htmlFor="score">Score</Label>
                        <Input
                            type="text"
                            id="score"
                            value={data.score}
                            onChange={(e) => setData("score", e.target.value)}
                            placeholder="Score"
                        />
                        {errors.score && (
                            <p className="text-red-600">{errors.score}</p>
                        )}
                    </FormRow>
                    <FormRow type="student">
                        <Label htmlFor="teacher">Teacher</Label>
                        <Select
                            id="teacher"
                            aria-label="Default select example"
                            value={data.teacher}
                            onChange={(e) => setData("teacher", e.target.value)}
                        >
                            <option value="" defaultChecked>
                                Teacher
                            </option>
                            {teachers.map((teacher) => (
                                <option value={teacher.name} key={teacher.id}>
                                    {teacher.name}
                                </option>
                            ))}
                        </Select>
                        {errors.teacher && (
                            <p className="text-red-600">{errors.teacher}</p>
                        )}
                    </FormRow>
                    <FormRow type="student">
                        <Label htmlFor="time">Time</Label>
                        <Select
                            id="time"
                            aria-label="Default select example"
                            value={data.time}
                            onChange={(e) => setData("time", e.target.value)}
                        >
                            <option value="" defaultChecked>
                                Time
                            </option>
                            {times.map((time) => (
                                <option value={time.name} key={time.id}>
                                    {time.time}
                                </option>
                            ))}
                        </Select>
                        {errors.time && (
                            <p className="text-red-600">{errors.time}</p>
                        )}
                    </FormRow>

                    <FormRow type="submit">
                        <Button
                            variation="secondary"
                            type="reset"
                            onClick={() =>
                                get(route("scores.show", student[0].id))
                            }
                        >
                            Back
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? "Updating" : "Update Score"}
                        </Button>
                    </FormRow>
                </div>
            </Form>
        </StyledCreateStudent>
    );
}

EditForm.layout = (page) => <AppLayout>{page}</AppLayout>;
export default EditForm;
