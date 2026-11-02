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

function PartnerForm({ partner, id }) {
    const partnerId = partner ? partner.id : null;

    const { data, setData, post, get, put, processing, errors, reset } =
        useForm(
            partnerId
                ? {
                      id: partner.id,
                      name: partner.name,
                      last: partner.last,
                      phone: partner.phone,
                      email: partner.email,
                      share: partner.share,
                      project_id: id,
                  }
                : {
                      name: "Ahmad",
                      last: "Ali",
                      phone: "456789",
                      email: "abc@gmail.com",
                      share: "30",
                      project_id: id,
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
                    {id && (
                        <FormRow type="student">
                            <Label htmlFor="project_id">Project Name</Label>
                            <Input
                                type="text"
                                id="project_id"
                                disabled
                                value={data.project_id}
                            />
                        </FormRow>
                    )}
                    <FormRow type="student">
                        <Label htmlFor="name">Partner Name</Label>
                        <Input
                            type="text"
                            id="name"
                            value={data.name}
                            onChange={(e) => setData("name", e.target.value)}
                            placeholder="Partner Name"
                        />
                        {errors.name && (
                            <p className="text-red-600">{errors.name}</p>
                        )}
                    </FormRow>
                    <FormRow type="student">
                        <Label htmlFor="last">Partner Name Last</Label>
                        <Input
                            type="text"
                            id="last"
                            value={data.last}
                            onChange={(e) => setData("last", e.target.value)}
                            placeholder="Partner Name"
                        />
                        {errors.last && (
                            <p className="text-red-600">{errors.last}</p>
                        )}
                    </FormRow>

                    <FormRow type="student">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                            type="number"
                            id="phone"
                            value={data.phone}
                            onChange={(e) => setData("phone", e.target.value)}
                            placeholder="Phone Number"
                        />
                        {errors.phone && (
                            <p className="text-red-600">{errors.phone}</p>
                        )}
                    </FormRow>
                </div>
                <div>
                    <FormRow type="student">
                        <Label htmlFor="email">Eamil</Label>
                        <Input
                            type="email"
                            id="email"
                            value={data.email}
                            onChange={(e) => setData("email", e.target.value)}
                            placeholder="Eamil"
                        />
                        {errors.email && (
                            <p className="text-red-600">{errors.email}</p>
                        )}
                    </FormRow>
                    <FormRow type="student">
                        <Label htmlFor="share">
                            {id ? "Money $" : "Share %"}
                        </Label>
                        <Input
                            type="number"
                            id="share"
                            value={data.share}
                            onChange={(e) => setData("share", e.target.value)}
                            placeholder={id ? "Money $" : "Share %"}
                        />
                        {errors.share && (
                            <p className="text-red-600">{errors.share}</p>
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
