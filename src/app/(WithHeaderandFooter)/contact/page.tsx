"use client";
import {
  IContactEnquiry,
  useAddContactEnquiry,
} from "@/services/contact.service";
import { Btn1 } from "@/utils/button";
import { cleanPhone } from "@/utils/validations";
import Link from "next/link";
import React, { useState } from "react";
import toast from "react-hot-toast";

function Page() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const { mutateAsync: addEnquiry } = useAddContactEnquiry();

  const contactFields = [
    { label: "Name", value: name, set: setName, field: "input" },
    {
      label: "Email",
      value: email,
      set: setEmail,
      field: "input",
      type: "email",
    },
    {
      label: "Phone",
      value: phone,
      set: setPhone,
      field: "input",
      type: "tel",
    },
    { label: "Message", value: message, set: setMessage, field: "textarea" },
  ];

  const reset = () => {
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const obj = {
        name,
        email,
        phone,
        message,
      } as IContactEnquiry;
      const { data: res } = await addEnquiry(obj);
      if (res?.message) {
        toast.success(res?.message);
        reset();
      }
    } catch (error: any) {
      console.log(error);
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <main>
      <section className="pb-28 border-t border-[#00000050]">
        <div className="container mx-auto">
          <div className="text-center lg:w-[70%] mx-auto mb-20">
            <h1
              className="text-[160px] rsm:text-[75px] rsm:leading-[90px]  font-medium"
              data-aos="fade-right"
            >
              Contact Us
            </h1>
            <p data-aos="fade-up">
              {" "}
              Get in touch with Rules Sport Tech. We&apos;re passionate about
              elevating the world of sports and creating impactful events.
              Let&apos;s collaborate and make a difference
            </p>
          </div>
          <div className="bg-[#1a1a1a] p-[1pc] lg:p-[3pc] border rounded-3xl">
            <div className="grid grid-cols-12 gap-4 lg:gap-11">
              <div className="col-span-12 lg:col-span-5">
                <div className="rounded-3xl p-[2pc] bg-[#000] text-white">
                  <h1>Contact information</h1>
                  <ul className="my-4 space-y-3">
                    <li>
                      <h5 className="yellow !mb-0">Email</h5>
                      <p>
                        <Link href="mailto:contact@rulesglobal.com">
                          contact@rulesglobal.com
                        </Link>
                      </p>
                    </li>
                    <li>
                      <h5 className="yellow !mb-0">Phone</h5>
                      <p>
                        <Link href="tel:+919811999233">(+91)9811999233</Link>
                      </p>
                    </li>
                    <li>
                      <h5 className="yellow !mb-0">Address</h5>
                      <p>
                        Unit 133, First Floor, Rectangle One, District Center,
                        Saket, New Delhi 110017
                      </p>
                    </li>
                  </ul>
                  {/* <SocialLinks /> */}
                </div>
              </div>
              <div className="col-span-12 lg:col-span-7">
                <form
                  onSubmit={handleSubmit}
                  className="grid grid-cols-2 gap-x-4 gap-y-8 text-black"
                >
                  {contactFields.map(
                    ({ label, field, set, value, type }, i) => {
                      return (
                        <div
                          className={`${
                            label.toLowerCase() == "name" ||
                            label.toLowerCase() == "message"
                              ? "col-span-2"
                              : ""
                          }`}
                          key={i}
                        >
                          {field == "input" && (
                            <input
                              type={type ? type : "text"}
                              className="form-control !py-4 border border-[#00000050] rounded-lg"
                              placeholder={label}
                              value={value}
                              onChange={(e) => {
                                let val = e.target.value;
                                if (label.toLowerCase() == "phone") {
                                  val = cleanPhone(val);
                                }
                                set(val);
                              }}
                              required
                              {...(label.toLowerCase() === "phone" && {
                                minLength: 10,
                                maxLength: 15,
                              })}
                            />
                          )}
                          {field == "textarea" && (
                            <textarea
                              rows={3}
                              className="form-control !py-4 border border-[#00000050] rounded-lg"
                              placeholder={label}
                              value={value}
                              onChange={(e) => set(e.target.value)}
                              required
                            />
                          )}
                        </div>
                      );
                    }
                  )}
                  <div className="col-span-2">
                    <Btn1
                      btn
                      type="submit"
                      className="!mt-0"
                      text="Send Message"
                    />
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>{" "}
    </main>
  );
}

export default Page;
