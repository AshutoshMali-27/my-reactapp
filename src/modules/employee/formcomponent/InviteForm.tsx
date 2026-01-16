import React, { useEffect, useState } from "react";
import {
  getallmanager,
  getCountries,
  getDepartment,
  getemployeestatus,
  getjobtitle,
  getPaygrade,
  getUserLevel,
} from "../employeeapi";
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
import { useAppDispatch, useAppSelector } from "../../../app/hook";
import { createEmployee } from "../emplopyeeSlice";
import SubmitButton from "../../../shared/SubmitButton";

export default function InviteForm() {
  const [step, setStep] = useState(1);
  const [countryNames, setCountryNames] = useState<Option[]>([]);
  const [UserTypes, setUserTypes] = useState<Option[]>([]);
  const [department, setdepartment] = useState<Option[]>([]);
  const [paygrade, setPayGrade] = useState<Option[]>([]);
  const [jobtitle, setjobtitle] = useState<Option[]>([]);
  const [manager, setmanager] = useState<Option[]>([]);
  const [employestatus, setemployestatus] = useState<Option[]>([]);
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const data: CountryInfo[] = await getCountries();
        if (data) {
          setCountryNames(
            data.map((c) => ({
              value: c.countryId, // id
              label: c.countryName, // name
            })),
          );
        }
      } catch (err) {
        console.error("Error fetching countries", err);
      }
    };

    const fetchUserTypes = async () => {
      try {
        const data1: userlevel[] = await getUserLevel();
        if (data1) {
          setUserTypes(
            data1.map((q) => ({
              value: q.id,
              label: q.userLevel,
            })),
          );
        }
      } catch (err) {
        console.error("Error fetching user types", err);
      }
    };

    const fetchDepartment = async () => {
      try {
        const department: department[] = await getDepartment();
        if (department) {
          setdepartment(
            department.map((q) => ({
              value: q.id,
              label: q.department,
            })),
          );
        }
      } catch (err) {
        console.error("Error fetching user types", err);
      }
    };

    const payGrade = async () => {
      try {
        const paygrade: paygrade[] = await getPaygrade();
        if (paygrade) {
          setPayGrade(
            paygrade.map((q) => ({
              value: q.id,
              label: q.payGrade,
            })),
          );
        }
      } catch (err) {
        console.error("Error fetching user types", err);
      }
    };

    const jobtitle = async () => {
      try {
        const jobtitle: jobtitle[] = await getjobtitle();
        if (jobtitle) {
          setjobtitle(
            jobtitle.map((q) => ({
              value: q.id,
              label: q.jobtitle,
            })),
          );
        }
      } catch (err) {
        console.error("Error fetching user types", err);
      }
    };

    const getmanager = async () => {
      try {
        const manager: manager[] = await getallmanager();
        if (manager) {
          setmanager(
            manager.map((q) => ({
              value: q.managerId,
              label: q.managerName,
            })),
          );
        }
      } catch (err) {
        console.error("Error fetching user types", err);
      }
    };

    const employeestatus = async () => {
      try {
        const empstatus: employeestatus[] = await getemployeestatus();
        if (empstatus) {
          setemployestatus(
            empstatus.map((q) => ({
              value: q.statusId,
              label: q.statusName,
            })),
          );
        }
      } catch (err) {
        console.error("Error fetching user types", err);
      }
    };

    employeestatus();
    getmanager();
    jobtitle();
    payGrade();
    fetchDepartment();
    fetchCountries();
    fetchUserTypes();
  }, []);
  const [formData, setFormData] = useState<EmployeeFormData>({
    email: "",
    empNo: "",
    firstName: "",
    lastName: "",
    userLevelId: null,
    countryId: null,
    joinDate: null,
    departmentId: null,
    jobTitleId: null,
    managerId: null,
    empStatusId: null,
    payGradeId: null,
  });

  const dispatch = useAppDispatch();
  const { loading, error, success } = useAppSelector((state) => state.employee);

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 2));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  const step1Fields = [
    "email",
    "empNo",
    "firstName",
    "lastName",
    "userLevelId",
    "countryId",
  ];
  const isStep1Valid = () => {
    return step1Fields.every(
      (field) => formData[field] && formData[field].toString().trim() !== "",
    );
  };
  const handleNext = () => {
    if (!isStep1Valid()) {
      alert("Please fill all fields in Step 1 before proceeding.");
      return;
    }
    setStep(2);
  };
  const handleSubmit = () => {
    debugger;
    dispatch(createEmployee(formData));
  };
  return (
    <>
      <ol className="flex w-full items-center space-x-2 rounded-lg border border-gray-200 bg-white p-3 text-center text-sm font-medium text-gray-500 shadow-xs sm:space-x-4 sm:p-4 sm:text-base dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">
        {["Mandatory User Information", "Other Optional Details"].map(
          (label, index) => {
            const currentStep = index + 1;
            const isActive = currentStep === step;
            const isCompleted = currentStep < step;

            return (
              <li
                key={index}
                className={`flex items-center ${
                  isActive
                    ? "text-blue-600 dark:text-blue-500"
                    : isCompleted
                      ? "text-green-600 dark:text-green-500"
                      : ""
                }`}
              >
                <span
                  className={`me-2 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs ${
                    isActive
                      ? "border-blue-600 dark:border-blue-500"
                      : isCompleted
                        ? "border-green-600 dark:border-green-500"
                        : "border-gray-500 dark:border-gray-400"
                  }`}
                >
                  {currentStep}
                </span>
                {label}
                {currentStep < 2 && (
                  <svg
                    className="ms-2 h-3 w-3 sm:ms-4 rtl:rotate-180"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 12 10"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="m7 9 4-4-4-4M1 9l4-4-4-4"
                    />
                  </svg>
                )}
              </li>
            );
          },
        )}
      </ol>

      {/* Step Content */}
      <div className="mt-6">
        {step === 1 && (
          <div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="txtEmail">Email</Label>
                </div>
                <TextInput
                  id="txtEmail"
                  type="email"
                  rightIcon={HiMail}
                  placeholder="name@flowbite.com"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>

              <div>
                <div className="mb-2 block">
                  <Label htmlFor="txtEmpNo">Employee Number</Label>
                </div>
                <TextInput
                  id="txtEmpNo"
                  placeholder="Employyee Number"
                  required
                  value={formData.empNo}
                  onChange={(e) =>
                    setFormData({ ...formData, empNo: e.target.value })
                  }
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
                  value={formData.firstName}
                  onChange={(e) =>
                    setFormData({ ...formData, firstName: e.target.value })
                  }
                />
              </div>

              <div>
                <div className="mb-2 block">
                  <Label htmlFor="txtLastName">Last Name</Label>
                </div>
                <TextInput
                  id="txtLastName"
                  placeholder="Last name"
                  required
                  value={formData.lastName}
                  onChange={(e) =>
                    setFormData({ ...formData, lastName: e.target.value })
                  }
                />
              </div>

              <div>
                <div className="mb-2 block">
                  <Label htmlFor="txtUserLevel">User Level</Label>
                </div>
                <DropdownComp
                  name="usertype"
                  placeholder="Select UserType"
                  options={UserTypes}
                  onChange={(val) =>
                    setFormData({ ...formData, userLevelId: val })
                  }
                />
              </div>

              <div>
                <div className="mb-2 block">
                  <Label htmlFor="txtCountry">Country </Label>
                </div>
                <DropdownComp
                  name="country"
                  placeholder="Select Country"
                  options={countryNames}
                  onChange={(val) =>
                    setFormData({ ...formData, countryId: val })
                  }
                />
              </div>
            </div>
          </div>
        )}
        {step === 2 && (
          <div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="txtJoinDate">Joining Date</Label>
                </div>
                <Datepicker
                  onChange={(date: Date) => {
                    setFormData({
                      ...formData,
                      joinDate: date.toISOString().split("T")[0],
                    });
                  }}
                />
              </div>
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="ddlDepartment">Department </Label>
                </div>
                <DropdownComp
                  name="department"
                  placeholder="Select Department"
                  options={department}
                  onChange={(val) =>
                    setFormData({ ...formData, departmentId: val })
                  }
                />
              </div>
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="ddlDepartment">Job Title </Label>
                </div>
                <DropdownComp
                  name="jobtitle"
                  placeholder="Select JobTitle"
                  options={jobtitle}
                  onChange={(val) =>
                    setFormData({ ...formData, jobTitleId: val })
                  }
                />
              </div>
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="ddlManager"> Manager </Label>
                </div>
                <DropdownComp
                  name="manager"
                  placeholder="Select manager"
                  options={manager}
                  onChange={(val) =>
                    setFormData({ ...formData, managerId: val })
                  }
                />
              </div>
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="ddlEmpStatus"> Employee Status </Label>
                </div>
                <DropdownComp
                  name="empstatus"
                  placeholder="Select employee status"
                  options={employestatus}
                  onChange={(val) =>
                    setFormData({ ...formData, empStatusId: val })
                  }
                />
              </div>
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="ddlPayGrade"> Pay Grade </Label>
                </div>
                <DropdownComp
                  name="paygrade"
                  placeholder="Select paygrade"
                  options={paygrade}
                  onChange={(val) =>
                    setFormData({ ...formData, payGradeId: val })
                  }
                />
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="mt-6">
        <div className="flex w-full justify-end space-x-3">
          <Button
            onClick={() => setStep(1)}
            disabled={step === 1}
            className="px-6"
          >
            Previous
          </Button>

          {step < 2 ? (
            <Button onClick={handleNext} color="blue" className="px-6">
              Next
            </Button>
          ) : (
            <SubmitButton
              onClick={handleSubmit}
              loading={loading}
              label="Submit"
              loadingLabel="Saving..."
              color="green"
            />
          )}
        </div>
        {error && <p style={{ color: "red" }}>{error}</p>}
        {success && (
          <p style={{ color: "green" }}>Employee saved successfully!</p>
        )}
      </div>
    </>
  );
}
