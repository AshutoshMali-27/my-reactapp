import React, { useEffect, useState } from "react";
import {
  Button,
  ButtonGroup,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Label,
  TextInput,
  Dropdown,
  DropdownItem,
  Datepicker,
} from "flowbite-react";
import { HiFilter, HiMail, HiUserAdd } from "react-icons/hi";

import { HiOutlineArrowTopRightOnSquare } from "react-icons/hi2";
import DropdownComp from "../../../shared/DropdownComp";
import type {
  CountryInfo,
  department,
  EmployeeFormData,
  employeestatus,
  jobtitle,
  manager,
  Option,
  paygrade,
  userlevel,
} from "../employeemodel";
import {
  getallmanager,
  getCountries,
  getDepartment,
  getemployeestatus,
  getjobtitle,
  getPaygrade,
  getUserLevel,
} from "../employeeapi";
import { useAppDispatch, useAppSelector } from "../../../app/hook";
import { createEmployee } from "../emplopyeeSlice";
import SubmitButton from "../../../shared/SubmitButton";
import InviteForm from "../formcomponent/InviteForm";

export default function EmployeeButtonGroup() {
  const [openModal, setOpenModal] = useState(false);
  const [openModal1, setOpenModal1] = useState(false);
  const [openModal2, setOpenModal2] = useState(false);
  const [modalSize, setModalSize] = useState<string>("7xl");
  const [step, setStep] = useState(1);
  const nextStep1 = () => setStep((prev) => Math.min(prev + 1, 6));
  const prevStep1 = () => setStep((prev) => Math.max(prev - 1, 1));

  const [workExperiences, setWorkExperiences] = useState([
    { company: "", role: "", years: "" },
  ]);
  // handle input change
  const handleChange = (index, field, value) => {
    const updated = [...workExperiences];
    updated[index][field] = value;
    setWorkExperiences(updated);
  };

  const addExperience = () => {
    setWorkExperiences([
      ...workExperiences,
      { company: "", role: "", years: "" },
    ]);
  };

  const removeExperience = (index) => {
    const updated = workExperiences.filter((_, i) => i !== index);
    setWorkExperiences(updated);
  };

  const [contacts, setContacts] = useState([
    {
      address: "",
      email: "",
      phone: "",
      pincode: "",
      country: "",
      zipCode: "",
    },
  ]);

  const handleContactChange = (index, field, value) => {
    const updatedContacts = [...contacts];
    updatedContacts[index][field] = value;
    setContacts(updatedContacts);
  };

  const addContact = () => {
    setContacts([
      ...contacts,
      {
        address: "",
        email: "",
        phone: "",
        pincode: "",
        country: "",
        zipCode: "",
      },
    ]);
  };

  const removeContact = (index) => {
    const updatedContacts = contacts.filter((_, i) => i !== index);
    setContacts(updatedContacts);
  };

  const [education, setEducation] = useState([
    { institution: "", degree: "", field: "", year: "", grade: "" },
  ]);

  const handleEducationChange = (index, field, value) => {
    debugger;
    const updated = [...education];
    updated[index][field] = value;
    console.log("Updated Education:", updated);
    setEducation(updated);
  };

  const addEducation = () => {
    debugger;
    setEducation([
      ...education,
      { institution: "", degree: "", field: "", year: "", grade: "" },
    ]);
  };

  const removeEducation = (index) => {
    debugger;
    const updated = education.filter((_, i) => i !== index);
    setEducation(updated);
  };

  return (
    <div>
      <ButtonGroup outline>
        <Button
          className="dark:text-blue-50"
          onClick={() => setOpenModal(true)}
        >
          <HiOutlineArrowTopRightOnSquare className="me-2 h-4 w-4" />
          Invite an Employee
        </Button>
        <Button
          className="dark:text-blue-50"
          onClick={() => setOpenModal1(true)}
        >
          <HiUserAdd className="me-2 h-4 w-4" />
          Add a New Employee
        </Button>
        <Button
          className="dark:text-blue-50"
          onClick={() => setOpenModal2(true)}
        >
          <HiFilter className="me-3 h-4 w-4" />
          Filter Employee
        </Button>
      </ButtonGroup>

      <Modal show={openModal} size="4xl" onClose={() => setOpenModal(false)}>
        <ModalHeader> Invite an Employee</ModalHeader>
        <ModalBody>
          <InviteForm />
        </ModalBody>
      </Modal>
      <Modal
        show={openModal1}
        size={modalSize}
        onClose={() => setOpenModal1(false)}
      >
        <ModalHeader> Add a New Employee</ModalHeader>
        <ModalBody>
          <ol className="flex w-full items-center justify-between rounded-lg border border-gray-200 bg-white p-3 text-sm font-medium text-gray-500 shadow-sm sm:p-4 sm:text-base dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">
            {[
              "Personal",
              "Identification",
              "Work",
              "Education",
              "Contact",
              "Report",
            ].map((label, index) => {
              const currentStep = index + 1;
              const isActive = currentStep === step;
              const isCompleted = currentStep < step;

              return (
                <li
                  key={index}
                  className={`flex items-center ${
                    isActive
                      ? "text-blue-600 dark:text-blue-400"
                      : isCompleted
                        ? "text-green-600 dark:text-green-400"
                        : "text-gray-500 dark:text-gray-400"
                  }`}
                >
                  <span
                    className={`me-2 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${
                      isActive
                        ? "border-blue-600 bg-blue-100 text-blue-600 dark:border-blue-400 dark:bg-blue-900 dark:text-blue-300"
                        : isCompleted
                          ? "border-green-600 bg-green-100 text-green-600 dark:border-green-400 dark:bg-green-900 dark:text-green-300"
                          : "border-gray-400 bg-gray-100 text-gray-500 dark:border-gray-500 dark:bg-gray-700 dark:text-gray-300"
                    } `}
                  >
                    {isCompleted ? "✓" : currentStep}
                  </span>
                  <span className="hidden sm:inline">{label}</span>
                  {currentStep !== 6 && (
                    <span className="mx-2 h-[2px] w-6 flex-shrink-0 bg-gray-300 sm:w-10 dark:bg-gray-600"></span>
                  )}
                </li>
              );
            })}
          </ol>

          {/* Step content */}
          <div className="mt-6">
            {step === 1 && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="mb-2 block">
                    <Label htmlFor="txtEmpNo">Employee Number</Label>
                  </div>
                  <TextInput
                    id="txtEmpNo"
                    type="text"
                    placeholder="EMP001"
                    required
                  />
                </div>
                <div>
                  <div className="mb-2 block">
                    <Label htmlFor="txtFirstName">First Name</Label>
                  </div>
                  <TextInput
                    id="txtFirstName"
                    placeholder="First name"
                    required
                  />
                </div>
                <div>
                  <div className="mb-2 block">
                    <Label htmlFor="txtLastName">Last Name</Label>
                  </div>
                  <TextInput
                    id="txtLastName"
                    type="text"
                    placeholder="Last name"
                    required
                  />
                </div>
                <div>
                  <div className="mb-2 block">
                    <Label htmlFor="txtDateOfBirth">Date of Birth</Label>
                  </div>
                  <Datepicker id="txtDateOfBirth" />
                </div>
                <div>
                  <div className="mb-2 block">
                    <Label htmlFor="ddlNation">Nationality </Label>
                  </div>
                  <DropdownComp
                    name="menu"
                    placeholder="Select Nationality"
                    options={["India", "South Africa", "America", "France"]}
                    onChange={(val) => console.log("Menu selected:", val)}
                  />
                </div>
                <div>
                  <div className="mb-2 block">
                    <Label htmlFor="ddlNation">Gender </Label>
                  </div>
                  <DropdownComp
                    name="menu"
                    placeholder="Select Gender"
                    options={["Men", "Women", "Other", "Prefer not to say"]}
                    onChange={(val) => console.log("Menu selected:", val)}
                  />
                </div>
                <div>
                  <div className="mb-2 block">
                    <Label htmlFor="ddlNation">Marital Status </Label>
                  </div>
                  <DropdownComp
                    name="menu"
                    placeholder="Select Marital Status"
                    options={[
                      "Married",
                      "Single",
                      "Divorced",
                      "Widowed",
                      "Other",
                    ]}
                    onChange={(val) => console.log("Menu selected:", val)}
                  />
                </div>
                <div>
                  <div className="mb-2 block">
                    <Label htmlFor="ddlNation">Ethnicity </Label>
                  </div>
                  <DropdownComp
                    name="menu"
                    placeholder="Select Ethnicity"
                    options={[
                      "North American ",
                      "Asian",
                      "African",
                      "South American",
                      "European",
                    ]}
                    onChange={(val) => console.log("Menu selected:", val)}
                  />
                </div>
              </div>
            )}
            {step === 2 && (
              <div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="ddlNation">Immigration Status </Label>
                    </div>
                    <DropdownComp
                      name="menu"
                      placeholder="Select Ethnicity"
                      options={[
                        "Citizen ",
                        "Work Permit Holder",
                        "Permanent Resident",
                      ]}
                      onChange={(val) => console.log("Menu selected:", val)}
                    />
                  </div>
                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="txtPAN">PAN ID</Label>
                    </div>
                    <TextInput
                      id="txtPAN"
                      type="text"
                      placeholder="PAN No"
                      required
                    />
                  </div>
                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="txtaadhar">Aadhaar ID</Label>
                    </div>
                    <TextInput
                      id="txtaadhar"
                      type="text"
                      placeholder="AADHAR No"
                      required
                    />
                  </div>

                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="txtDriveLisc">Driving License</Label>
                    </div>
                    <TextInput
                      id="txtDriveLisc"
                      type="text"
                      placeholder="Driving License No"
                      required
                    />
                  </div>
                </div>
              </div>
            )}
            {step === 3 && (
              <div>
                <div>
                  <h3 className="mb-4 text-lg font-semibold text-gray-800 dark:text-gray-200">
                    Work Experience
                  </h3>

                  {workExperiences.map((exp, index) => (
                    <div
                      key={index}
                      className="mb-4 rounded-lg border border-gray-300 p-4 shadow-sm dark:border-gray-600"
                    >
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div>
                          <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
                            Company Name
                          </label>
                          <TextInput
                            placeholder="Enter company name"
                            value={exp.company}
                            onChange={(e) =>
                              handleChange(index, "company", e.target.value)
                            }
                            required
                          />
                        </div>

                        <div>
                          <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
                            Role / Designation
                          </label>
                          <TextInput
                            placeholder="Enter role/designation"
                            value={exp.role}
                            onChange={(e) =>
                              handleChange(index, "role", e.target.value)
                            }
                            required
                          />
                        </div>

                        <div>
                          <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
                            Years of Experience
                          </label>
                          <TextInput
                            placeholder="Enter years"
                            value={exp.years}
                            onChange={(e) =>
                              handleChange(index, "years", e.target.value)
                            }
                            required
                          />
                        </div>
                        <div>
                          <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
                            Start Date
                          </label>
                          <Datepicker />
                        </div>
                        <div>
                          <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
                            End Date
                          </label>
                          <Datepicker />
                        </div>
                      </div>

                      {/* Remove button (only show if more than 1 experience) */}
                      {workExperiences.length > 1 && (
                        <Button
                          size="xs"
                          color="alternative"
                          className="mt-3"
                          onClick={() => removeExperience(index)}
                        >
                          Remove
                        </Button>
                      )}
                    </div>
                  ))}

                  <Button color="blue" onClick={addExperience}>
                    + Add Experience
                  </Button>
                </div>
              </div>
            )}
            {step === 4 && (
              <div>
                <h3 className="mb-4 text-lg font-semibold text-gray-800 dark:text-gray-200">
                  Education Details
                </h3>

                {education.map((edu, index) => (
                  <div
                    key={index}
                    className="mb-6 rounded-lg border border-gray-200 p-4 shadow-sm dark:border-gray-700"
                  >
                    <h4 className="text-md mb-3 font-medium text-blue-600 dark:text-blue-400">
                      Education {index + 1}
                    </h4>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {/* School / College */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
                          School / College
                        </label>
                        <TextInput
                          placeholder="Enter school or college"
                          value={edu.institution}
                          onChange={(e) =>
                            handleEducationChange(
                              index,
                              "institution",
                              e.target.value,
                            )
                          }
                          required
                        />
                      </div>

                      {/* Degree */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
                          Degree / Qualification
                        </label>
                        <TextInput
                          placeholder="Enter degree or qualification"
                          value={edu.degree}
                          onChange={(e) =>
                            handleEducationChange(
                              index,
                              "degree",
                              e.target.value,
                            )
                          }
                          required
                        />
                      </div>

                      {/* Field of Study */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
                          Field of Study
                        </label>
                        <TextInput
                          placeholder="Enter field of study"
                          value={edu.field}
                          onChange={(e) =>
                            handleEducationChange(
                              index,
                              "field",
                              e.target.value,
                            )
                          }
                          required
                        />
                      </div>

                      {/* Year of Passing */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
                          Year of Passing
                        </label>
                        <TextInput
                          type="number"
                          placeholder="Enter year"
                          value={edu.year}
                          onChange={(e) =>
                            handleEducationChange(index, "year", e.target.value)
                          }
                          required
                        />
                      </div>

                      {/* Grade / Percentage */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
                          Grade / Percentage
                        </label>
                        <TextInput
                          placeholder="Enter grade or percentage"
                          value={edu.grade}
                          onChange={(e) =>
                            handleEducationChange(
                              index,
                              "grade",
                              e.target.value,
                            )
                          }
                        />
                      </div>
                    </div>

                    {/* Remove Button */}
                    <div className="mt-4 flex justify-end">
                      <Button
                        color="alternative"
                        size="sm"
                        onClick={() => removeEducation(index)}
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                ))}

                {/* Add New Education */}
                <Button color="blue" onClick={addEducation}>
                  + Add Education
                </Button>
              </div>
            )}

            {step === 5 && (
              <div>
                <h3 className="mb-4 text-lg font-semibold text-gray-800 dark:text-gray-200">
                  Contact Details
                </h3>

                {contacts.map((contact, index) => (
                  <div
                    key={index}
                    className="mb-6 rounded-lg border border-gray-200 p-4 shadow-sm dark:border-gray-700"
                  >
                    <h4 className="text-md mb-3 font-medium text-blue-600 dark:text-blue-400">
                      Contact {index + 1}
                    </h4>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {/* Address */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
                          Address
                        </label>
                        <TextInput
                          placeholder="Enter address"
                          value={contact.address}
                          onChange={(e) =>
                            handleContactChange(
                              index,
                              "address",
                              e.target.value,
                            )
                          }
                          required
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
                          Email
                        </label>
                        <TextInput
                          type="email"
                          placeholder="Enter email"
                          value={contact.email}
                          onChange={(e) =>
                            handleContactChange(index, "email", e.target.value)
                          }
                          required
                        />
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
                          Phone
                        </label>
                        <TextInput
                          type="tel"
                          placeholder="Enter phone number"
                          value={contact.phone}
                          onChange={(e) =>
                            handleContactChange(index, "phone", e.target.value)
                          }
                          required
                        />
                      </div>

                      {/* Pincode */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
                          Pincode
                        </label>
                        <TextInput
                          placeholder="Enter pincode"
                          value={contact.pincode}
                          onChange={(e) =>
                            handleContactChange(
                              index,
                              "pincode",
                              e.target.value,
                            )
                          }
                          required
                        />
                      </div>

                      {/* Country */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
                          Country
                        </label>
                        <TextInput
                          placeholder="Enter country"
                          value={contact.country}
                          onChange={(e) =>
                            handleContactChange(
                              index,
                              "country",
                              e.target.value,
                            )
                          }
                          required
                        />
                      </div>

                      {/* Zip Code */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
                          Zip Code
                        </label>
                        <TextInput
                          placeholder="Enter zip code"
                          value={contact.zipCode}
                          onChange={(e) =>
                            handleContactChange(
                              index,
                              "zipCode",
                              e.target.value,
                            )
                          }
                          required
                        />
                      </div>
                    </div>

                    {/* Remove button */}
                    <div className="mt-4 flex justify-end">
                      <Button
                        color="alternative"
                        size="sm"
                        onClick={() => removeContact(index)}
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                ))}

                {/* Add New Contact */}
                <Button color="blue" onClick={addContact}>
                  + Add Contact
                </Button>
              </div>
            )}
            {step === 6 && (
              <div>
                <h3 className="mb-4 text-lg font-semibold text-gray-800 dark:text-gray-200">
                  Reporting Details
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="ddlmamager">Reporting Manager </Label>
                    </div>
                    <DropdownComp
                      name="menu"
                      placeholder="Select Reporting Manager"
                      options={["James", "Robin", "Jack"]}
                      onChange={(val) => console.log("Menu selected:", val)}
                    />
                  </div>
                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="ddlNation">Assigned HR </Label>
                    </div>
                    <DropdownComp
                      name="menu"
                      placeholder="Select HR"
                      options={["Emmy", "Miya", "Emily"]}
                      onChange={(val) => console.log("Menu selected:", val)}
                    />
                  </div>
                  <div>
                    <input
                      id="acknowledge"
                      type="checkbox"
                      className="mr-2.5 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
                    />
                    <label
                      htmlFor="acknowledge"
                      className="text-sm text-gray-700 dark:text-gray-300"
                    >
                      I hereby acknowledge that the above details are true and
                      correct.
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ModalBody>
        <ModalFooter>
          {/* <Button onClick={() => setOpenModal1(false)}>I accept</Button>
          <Button color="alternative" onClick={() => setOpenModal1(false)}>
            Decline
          </Button> */}
          <div className="flex w-full justify-between">
            {/* Left-aligned Previous */}
            <Button onClick={prevStep1} disabled={step === 1} className="px-6">
              Previous
            </Button>

            {/* Right-aligned Next/Submit */}
            {step < 6 ? (
              <Button onClick={nextStep1} color="blue" className="px-6">
                Next
              </Button>
            ) : (
              <Button color="green" className="px-6">
                Submit
              </Button>
            )}
          </div>
        </ModalFooter>
      </Modal>
      <Modal show={openModal2} size="md" onClose={() => setOpenModal2(false)}>
        <ModalHeader>Filter Employee </ModalHeader>
        <ModalBody>
          <div className="space-y-6 p-6"></div>
        </ModalBody>
        <ModalFooter>
          <Button onClick={() => setOpenModal2(false)}>I accept</Button>
          <Button color="alternative" onClick={() => setOpenModal2(false)}>
            Decline
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}
