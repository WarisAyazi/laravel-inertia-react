import Button from "@/ui/Button";
import Form from "@/ui/Form";
import FormRow from "@/ui/FormRow";

import { useForm } from "@inertiajs/react";
import Select from "@/ui/Select";
import styled from "styled-components";
import Label from "@/ui/Label";
import Input from "@/ui/Input";
import toast from "react-hot-toast";
import Layout from "@/Layouts/layout/layout";
import Heading from "@/ui/Heading";

function ProjectForm({ project }) {
    const projectId = project ? project.id : null;

    const { data, setData, post, get, put, processing, errors, reset } =
        useForm(
            projectId
                ? {
                      id: project.id,
                      name: project.name,
                      type: project.type,
                      priority: project.priority,
                      start_date: project.start_date,
                      due_date: project.due_date,
                      duration: project.duration,
                      task: project.task,
                      status: project.status,
                  }
                : {
                      name: "Take item for university",
                      type: "General",
                      priority: "High",
                      start_date: "",
                      due_date: "",
                      duration: "12",
                      task: "Building",
                      status: "Critical",
                  },
        );
    const priorities = ["High", "Medium", "Low"];
    const statues = ["On track", "In progress", "Behind schedule", "Critical"];
    const types = ["Electronic", "General"];

    function onSubmit(e) {
        e.preventDefault();

        projectId
            ? put(route("project.update", project.id), {
                  onSuccess: () => {
                      toast.success("Project updated successfully 🎉.");
                      reset();
                  },
                  onError: () => {
                      toast.error("Failed to update Project 😞");
                  },
              })
            : post(route("project.store"), {
                  onSuccess: () => {
                      toast.success("Project added successfully 🎉.");
                      reset();
                  },
                  onError: () => {
                      toast.error("Failed to add Project 😞");
                  },
              });
    }
    return (
        <div class="card">
            <Heading as="h1">
                {projectId ? "Update Project" : "Create Project"}
            </Heading>
            <Form type="create" method="POST" onSubmit={onSubmit}>
                <div>
                    <FormRow type="student">
                        <Label htmlFor="name">Project Name</Label>
                        <Input
                            type="text"
                            id="name"
                            value={data.name}
                            onChange={(e) => setData("name", e.target.value)}
                            placeholder="Project Name"
                        />
                        {errors.name && (
                            <p className="text-red-600">{errors.name}</p>
                        )}
                    </FormRow>

                    <FormRow type="student">
                        <Label htmlFor="type">Project Type</Label>
                        <Select
                            id="type"
                            aria-label="Default select example"
                            value={data.type}
                            onChange={(e) => setData("type", e.target.value)}
                        >
                            <option value="" defaultChecked>
                                Project Type
                            </option>
                            {types.map((type) => (
                                <option value={type} key={type}>
                                    {type}
                                </option>
                            ))}
                        </Select>
                        {errors.type && (
                            <p className="text-red-600">{errors.type}</p>
                        )}
                    </FormRow>

                    <FormRow type="student">
                        <Label htmlFor="task">Project Task</Label>
                        <Input
                            type="text"
                            id="task"
                            value={data.task}
                            onChange={(e) => setData("task", e.target.value)}
                            placeholder="Project Task"
                        />
                        {errors.task && (
                            <p className="text-red-600">{errors.task}</p>
                        )}
                    </FormRow>

                    <FormRow type="student">
                        <Label htmlFor="priority">Priority</Label>
                        <Select
                            id="priority"
                            aria-label="Default select example"
                            value={data.priority}
                            onChange={(e) =>
                                setData("priority", e.target.value)
                            }
                        >
                            <option value="" defaultChecked>
                                Priority
                            </option>
                            {priorities.map((priority) => (
                                <option value={priority} key={priority}>
                                    {priority}
                                </option>
                            ))}
                        </Select>
                        {errors.priority && (
                            <p className="text-red-600">{errors.priority}</p>
                        )}
                    </FormRow>
                </div>
                <div>
                    <FormRow type="student">
                        <Label htmlFor="start_date">Start Date</Label>
                        <Input
                            type="date"
                            id="start_date"
                            value={data.start_date}
                            onChange={(e) =>
                                setData("start_date", e.target.value)
                            }
                            placeholder="Start Date"
                        />
                        {errors.start_date && (
                            <p className="text-red-600">{errors.start_date}</p>
                        )}
                    </FormRow>
                    <FormRow type="student">
                        <Label htmlFor="due_date">Due Date</Label>
                        <Input
                            type="date"
                            id="due_date"
                            value={data.due_date}
                            onChange={(e) =>
                                setData("due_date", e.target.value)
                            }
                            placeholder="Due Date"
                        />
                        {errors.due_date && (
                            <p className="text-red-600">{errors.due_date}</p>
                        )}
                    </FormRow>
                    <FormRow type="student">
                        <Label htmlFor="duration">Duration</Label>
                        <Input
                            type="number"
                            id="duration"
                            value={data.duration}
                            onChange={(e) =>
                                setData("duration", e.target.value)
                            }
                            placeholder="Duration"
                        />
                        {errors.duration && (
                            <p className="text-red-600">{errors.duration}</p>
                        )}
                    </FormRow>
                    <FormRow type="student">
                        <Label htmlFor="status">Status</Label>
                        <Select
                            id="status"
                            aria-label="Default select example"
                            value={data.status}
                            onChange={(e) => setData("status", e.target.value)}
                        >
                            <option value="" defaultChecked>
                                Status
                            </option>
                            {statues.map((status) => (
                                <option value={status} key={status}>
                                    {status}
                                </option>
                            ))}
                        </Select>
                        {errors.status && (
                            <p className="text-red-600">{errors.status}</p>
                        )}
                    </FormRow>

                    <FormRow type="submit">
                        <Button
                            variation="secondary"
                            type="reset"
                            onClick={() => get(route("project.index"))}
                        >
                            Back
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing && projectId
                                ? "Updating..."
                                : projectId
                                  ? "Update"
                                  : "Create"}
                        </Button>
                    </FormRow>
                </div>
            </Form>
        </div>
    );
}

ProjectForm.layout = (page) => <Layout>{page}</Layout>;

export default ProjectForm;
