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

function PartnerForm({ partner, project_id, partners }) {
    const partnerId = partner ? partner.id : null;

    const { data, setData, post, get, put, processing, errors, reset } =
        useForm(
            partnerId
                ? {
                      id: partner.id,
                      money_af: partner.money_af,
                      money_us: partner.money_us,
                      rate: partner.rate,
                      project_id: partner.project_id,
                      partner_id: partner.partner_id,
                  }
                : {
                      rate: "",
                      money_af: "",
                      money_us: "",
                      project_id: project_id,
                      partner_id: "",
                  },
        );

    function onSubmit(e) {
        e.preventDefault();
        partnerId
            ? put(route("partner.update", partner.id), {
                  onSuccess: () => {
                      toast.success("Partner updated successfully 🎉.");
                      reset();
                  },
                  onError: () => {
                      toast.error("Failed to update Partner 😞");
                  },
              })
            : post(route("partner.store"), {
                  onSuccess: () => {
                      toast.success("Partner added successfully 🎉.");
                      reset();
                  },
                  onError: () => {
                      toast.error("Failed to add Partner 😞");
                  },
              });
    }
    return (
        <div class="card">
            <Heading as="h1">
                {partnerId ? "Update Partner" : "Create Partner"}
            </Heading>
            <Form type="create" method="POST" onSubmit={onSubmit}>
                <div>
                    <FormRow type="student">
                        <Label htmlFor="project_id">Project ID</Label>
                        <Input
                            type="text"
                            id="project_id"
                            disabled
                            value={data.project_id}
                        />
                    </FormRow>

                    <FormRow type="student">
                        <Label htmlFor="how_much">
                            How Much Money Want to Add?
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
                        <Label htmlFor="partner_id">Partner Full Name</Label>
                        <Select
                            id="partner_id"
                            aria-label="Default select example"
                            value={data.partner_id}
                            onChange={(e) =>
                                setData("partner_id", e.target.value)
                            }
                        >
                            <option value="" defaultChecked>
                                Partner Full Name
                            </option>
                            {partners.map((partner) => (
                                <option value={partner.id} key={partner.id}>
                                    {partner.name} {partner.last}
                                </option>
                            ))}
                        </Select>
                        {errors.partner_id && (
                            <p className="text-red-600">{errors.partner_id}</p>
                        )}
                    </FormRow>
                    <FormRow type="submit">
                        <Button
                            variation="secondary"
                            type="reset"
                            onClick={() => {
                                id
                                    ? get(route("showpartner", id))
                                    : get(route("partner.index"));
                            }}
                        >
                            Back
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing && partnerId
                                ? "Updating..."
                                : partnerId
                                  ? "Update"
                                  : "Create"}
                        </Button>
                    </FormRow>
                </div>
            </Form>
        </div>
    );
}

PartnerForm.layout = (page) => <Layout>{page}</Layout>;

export default PartnerForm;
