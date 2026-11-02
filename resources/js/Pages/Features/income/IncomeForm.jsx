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

function IncomeForm({ income, id, partners }) {
    const incomeId = income ? income.id : null;

    const { data, setData, post, get, put, processing, errors, reset } =
        useForm(
            incomeId
                ? {
                      id: income.id,
                      who: income.who,
                      type: income.type,
                      how_much: income.how_much,
                      which_part: income.which_part,
                      project_id: income.project_id,
                  }
                : {
                      who: "",
                      type: "",
                      how_much: "",
                      which_part: "",
                      project_id: id,
                  },
        );
    const priorities = ["High", "Medium", "Low"];
    const statues = ["On track", "In progress", "Behind schedule", "Critical"];
    const types = ["Electronic", "Physical"];

    function onSubmit(e) {
        e.preventDefault();

        incomeId
            ? put(route("income.update", income.id), {
                  onSuccess: () => {
                      toast.success("Project updated successfully 🎉.");
                      reset();
                  },
                  onError: () => {
                      toast.error("Failed to update Project 😞");
                  },
              })
            : post(route("income.store"), {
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
                {incomeId
                    ? "Update Income Money for Project"
                    : "Add Income Money for Project"}
            </Heading>
            <Form type="create" method="POST" onSubmit={onSubmit}>
                <div>
                    <FormRow type="student">
                        <Label htmlFor="project_id">Project ID</Label>
                        <Input
                            type="text"
                            id="project_id"
                            value={data.project_id}
                            disabled
                        />
                    </FormRow>
                    <FormRow type="student">
                        <Label htmlFor="who">
                            Who want to add income (Partners)
                        </Label>
                        <Select
                            id="who"
                            value={data.who}
                            onChange={(e) => setData("who", e.target.value)}
                            aria-label="Default select example"
                        >
                            <option value="" defaultChecked>
                                Partners
                            </option>
                            {partners.map((partner) => (
                                <option value={partner.name} key={partner.id}>
                                    {partner.name} {partner.last}
                                </option>
                            ))}
                        </Select>

                        {errors.who && (
                            <p classwho="text-red-600">{errors.who}</p>
                        )}
                    </FormRow>

                    <FormRow type="student">
                        <Label htmlFor="type">Income Type</Label>
                        <Select
                            id="type"
                            aria-label="Default select example"
                            value={data.type}
                            onChange={(e) => setData("type", e.target.value)}
                        >
                            <option value="" defaultChecked>
                                Income Type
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
                </div>
                <div>
                    <FormRow type="student">
                        <Label htmlFor="how_much">How Much Want to Add</Label>
                        <Input
                            type="integer"
                            id="how_much"
                            value={data.how_much}
                            onChange={(e) =>
                                setData("how_much", e.target.value)
                            }
                            placeholder="How Much Want to Add"
                        />
                        {errors.how_much && (
                            <p className="text-red-600">{errors.how_much}</p>
                        )}
                    </FormRow>
                    <FormRow type="student">
                        <Label htmlFor="which_part">In Which Part</Label>
                        <Input
                            type="text"
                            id="which_part"
                            value={data.which_part}
                            onChange={(e) =>
                                setData("which_part", e.target.value)
                            }
                            placeholder="In Which Part"
                        />
                        {errors.which_part && (
                            <p className="text-red-600">{errors.which_part}</p>
                        )}
                    </FormRow>

                    <FormRow type="submit">
                        <Button
                            variation="secondary"
                            type="reset"
                            onClick={() => get(route("income.show", id))}
                        >
                            Back
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing && incomeId
                                ? "Updating..."
                                : incomeId
                                  ? "Update"
                                  : "Add"}
                        </Button>
                    </FormRow>
                </div>
            </Form>
        </div>
    );
}

IncomeForm.layout = (page) => <Layout>{page}</Layout>;

export default IncomeForm;
