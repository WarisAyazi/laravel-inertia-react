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

function DirayForm({ diary, project_id, partners }) {
    const diaryId = diary ? diary.id : null;

    const { data, setData, post, get, put, processing, errors, reset } =
        useForm(
            diaryId
                ? {
                      id: diary.id,
                      who: diary.who,
                      money_af: diary.money_af,
                      which_part: diary.which_part,
                      project_id: diary.project_id,
                  }
                : {
                      who: "",
                      money_af: "",
                      which_part: "",
                      project_id: project_id,
                  },
        );

    function onSubmit(e) {
        e.preventDefault();

        diaryId
            ? put(route("diary.update", diary.id), {
                  onSuccess: () => {
                      toast.success("Diary updated successfully 🎉.");
                      reset();
                  },
                  onError: () => {
                      toast.error("Failed to update Diary 😞");
                  },
              })
            : post(route("diary.store"), {
                  onSuccess: () => {
                      toast.success("Diary added successfully 🎉.");
                      reset();
                  },
                  onError: () => {
                      toast.error("Failed to add Diary 😞");
                  },
              });
    }
    return (
        <div class="card">
            <Heading as="h1">
                {diaryId ? "Update Diary Data" : "Add Diary Data"}
            </Heading>
            <Form type="create" method="POST" onSubmit={onSubmit}>
                <div>
                    {project_id && (
                        <FormRow type="student">
                            <Label htmlFor="project_id">Project ID</Label>
                            <Input
                                type="text"
                                id="project_id"
                                value={data.project_id}
                                disabled
                            />
                        </FormRow>
                    )}
                    <FormRow type="student">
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
                            <p className="text-red-600">{errors.money_af}</p>
                        )}
                    </FormRow>
                    <FormRow type="student">
                        <Label htmlFor="who">
                            Who want to add Money (Partners)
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
                </div>

                <div>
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
                        {project_id ? (
                            <Button
                                variation="secondary"
                                type="reset"
                                onClick={() =>
                                    get(route("diary.show", project_id))
                                }
                            >
                                Back
                            </Button>
                        ) : (
                            <Button
                                variation="secondary"
                                type="reset"
                                onClick={() => get(route("diary.index"))}
                            >
                                Back
                            </Button>
                        )}
                        <Button type="submit" disabled={processing}>
                            {processing && diaryId
                                ? "Updating..."
                                : diaryId
                                  ? "Update"
                                  : "Add"}
                        </Button>
                    </FormRow>
                </div>
            </Form>
        </div>
    );
}

DirayForm.layout = (page) => <Layout>{page}</Layout>;

export default DirayForm;
