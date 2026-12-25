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
import Row from "@/ui/Row";
import { useState } from "react";

function IncomeForm({ income, id, partners }) {
    const incomeId = income ? income.id : null;

    const { data, setData, post, get, put, processing, errors, reset } =
        useForm(
            incomeId
                ? {
                      id: income.id,
                      partner_id: income.partner_id,
                      rate: income.rate,
                      money_af: income.money_af,
                      money_us: income.money_us,
                      which_part: income.which_part,
                      project_id: income.project_id,
                  }
                : {
                      partner_id: "",
                      rate: "65",
                      money_af: "",
                      money_us: "",
                      which_part: "",
                      project_id: id,
                  },
        );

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
                        <Label htmlFor="how_much">
                            How Much Money You Want to Add?
                        </Label>
                        <Row type="rate">
                            <div>
                                <Label htmlFor="how_much">Afghani</Label>
                                <Input
                                    type="number"
                                    id="money_af"
                                    value={data.money_af}
                                    onChange={(e) =>
                                        setData("money_af", e.target.value)
                                    }
                                    placeholder="Afghani"
                                />
                                {errors.money_af && (
                                    <p className="text-red-600">
                                        {errors.money_af}
                                    </p>
                                )}
                            </div>
                            <div>
                                <Label htmlFor="rate"> Rate </Label>
                                <Input
                                    type="number"
                                    id="rate"
                                    value={data.rate}
                                    onChange={(e) =>
                                        setData("rate", e.target.value)
                                    }
                                    placeholder="Exchange Rate"
                                />
                                {errors.rate && (
                                    <p className="text-red-600">
                                        {errors.rate}
                                    </p>
                                )}
                            </div>
                            <div>
                                <Label htmlFor="money_us">Dollar </Label>
                                <Input
                                    type="number"
                                    id="money_us"
                                    value={
                                        (data.money_us =
                                            data.money_af / data.rate)
                                    }
                                    onChange={(e) =>
                                        setData("money_us", e.target.value)
                                    }
                                    placeholder="US Dollar"
                                />
                                {errors.money_us && (
                                    <p className="text-red-600">
                                        {errors.money_us}
                                    </p>
                                )}
                            </div>
                        </Row>
                    </FormRow>
                </div>

                <div>
                    <FormRow type="student">
                        <Label htmlFor="partner_id">
                            Who want to add Money (Partners)
                        </Label>
                        <Select
                            id="partner_id"
                            value={data.partner_id}
                            onChange={(e) =>
                                setData("partner_id", e.target.value)
                            }
                            aria-label="Default select example"
                        >
                            <option value="" defaultChecked>
                                Partners
                            </option>
                            {partners.map((partner) => (
                                <option value={partner.id} key={partner.id}>
                                    {partner.name} {partner.last}
                                </option>
                            ))}
                        </Select>

                        {errors.partner_id && (
                            <p classpartner_id="text-red-600">
                                {errors.partner_id}
                            </p>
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
