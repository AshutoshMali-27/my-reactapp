

































import {
  Button,
  Checkbox,
  FileInput,
  Label,
  Select,
  TextInput,
} from "flowbite-react";
import React, { useEffect, useState } from "react";
import DropdownComp from "../../../shared/DropdownComp";
import {
  Option,
  mstfinancialyear,
  type mstHeadType,
  type schemeName,
} from "../../../shared/models";
import {
  getComponentName,
  getFinancialYear,
  GetSchemeData,
  getSchemeName,
  reciptentryapi,
} from "../reciptentryapi";
import type {
  ReceiptEntryViewModel,
  TblSchemeBudgetDummy,
} from "../reciptentrymodel";
import { X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../../app/hook";
import { fetchFinancialYears } from "../ReciptSlice";
import { showPopup } from "../../../shared/PopupService";

export default function ReciptForm() {
  const [financialYear, setFinancialYear] = useState<Option[]>([]);
  const [selectedYear, setSelectedYear] = useState<number | "">("");
  const [schemeName, setSchemeName] = useState<Option[]>([]);
  const [selectedScheme, setSelectedScheme] = useState<number | "">("");
  const [componentName, setComponentName] = useState<Option[]>([]);
  const [selectedComponent, setSelectedComponent] = useState<number | "">("");
  const [ReciptData, setReciptData] = useState<ReceiptEntryViewModel | null>(
    null,
  );
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();

  console.log("User from Redux:", user);

  const [file, setFile] = useState<File | null>(null);
  const [fileUrl, setFileUrl] = useState<string>("");
  const [errorfileupload, seterrorfileupload] = useState<string>("");
  const [formData, setFormData] = useState<TblSchemeBudgetDummy>({
    cashBookId: 0,
    headCodeId: 0,
    headcodeName: "",
    financialYear: "",
    schemeBudgetAmount: 0,
    assigneBudgetAmount: 0,
    createBy: 0,
    grcopyDocName: "",
    grcopyDocPath: "",
    sanctionedOrderNo: "",
  });
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const data: mstfinancialyear[] = await getFinancialYear();
        if (data) {
          setFinancialYear(
            data.map((c) => ({
              value: c.id,
              label: c.fyName,
            })),
          );
        }
      } catch (err) {
        console.error("Error fetching countries", err);
      }
    };

    const fetchSchemeName = async () => {
      try {
        const schemename: schemeName[] = await getSchemeName();
        if (schemename) {
          setSchemeName(
            schemename.map((c) => ({
              value: c.id, // id
              label: c.cashBookNameEnglish, // name
            })),
          );
        }
      } catch (err) {
        console.error("Error fetching countries", err);
      }
    };

    fetchCountries();
    fetchSchemeName();
  }, []);
  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const yearId = Number(e.target.value);
    const yearLabel = e.target.options[e.target.selectedIndex].text;

    setSelectedYear(yearId);

    setFormData((prev) => ({
      ...prev,
      financialYear: yearLabel,
    }));

    // Clear error if valid selection
    if (errors.financialYear && yearId) {
      setErrors((prev) => ({ ...prev, financialYear: "" }));
    }

    console.log("Financial Year selected:", yearId, "Label:", yearLabel);
  };

  const handleSchemeSelect = (e) => {
    const schemeId = Number(e.target.value); // numeric id
    const schemeLabel = e.target.options[e.target.selectedIndex].text;

    setSelectedScheme(schemeId);
    setFormData((prev) => ({
      ...prev,
      cashBookId: Number(e.target.value),
    }));

    if (errors.cashBookId && schemeId) {
      setErrors((prev) => ({ ...prev, cashBookId: "" }));
    }

    console.log("Scheme selected:", schemeId, "Label:", schemeLabel);

    handleSchemeChange(schemeId); // still call your async fetch for components
  };

  const handleSchemeChange = async (schemeId: number) => {
    setSelectedScheme(schemeId);
    setComponentName([]);
    setSelectedComponent(0);
    const yearlabel =
      financialYear.find((fy) => fy.value === selectedYear)?.label || "";
    const componentId =
      componentName.find((c) => c.value === selectedComponent)?.value || 0;
    console.log(
      "Scheme changed:",
      schemeId,
      "Financial Year:",
      yearlabel,
      "component ID",
      componentId,
    );
    getSchemeData(schemeId, yearlabel, componentId);
    try {
      const comps = await getComponentName(schemeId);
      if (comps) {
        setComponentName(
          comps.map((c: any) => ({
            value: c.id,
            label: c.headNameEnglish,
          })),
        );
      }
    } catch (err) {
      console.error("Error fetching components", err);
    }
  };

  const handleComponentSelect = (e) => {
    const compId = Number(e.target.value); // convert safely
    const compLabel = e.target.options[e.target.selectedIndex].text;

    setSelectedComponent(compId);
    setFormData((prev) => ({
      ...prev,
      headCodeId: Number(e.target.value),
      headcodeName: e.target.options[e.target.selectedIndex].text,
    }));

    if (errors.headCodeId && compId) {
      setErrors((prev) => ({ ...prev, headCodeId: "" }));
    }
    console.log("Component selected:", compId, "Label:", compLabel);

    const schemeId =
      schemeName.find((s) => s.value === selectedScheme)?.value || 0;
    const yearlabel =
      financialYear.find((fy) => fy.value === selectedYear)?.label || "";

    console.log(
      "Scheme changed:",
      schemeId,
      "Financial Year:",
      yearlabel,
      "component ID",
      compId,
    );
    getSchemeData(schemeId, yearlabel, compId);
  };

  const getSchemeData = async (
    schemeId: number,
    financialYear: string,
    componentId: number,
  ) => {
    try {
      console.log("Calling API with:", schemeId, financialYear, componentId);

      const reciptdata = await GetSchemeData(
        schemeId,
        financialYear,
        componentId,
      );

      if (reciptdata && reciptdata.length > 0) {
        const model: ReceiptEntryViewModel = {
          receiptAmount: reciptdata[0].receiptAmount ?? 0,
          totalSpentAmount: reciptdata[0].totalSpentAmount ?? 0,
          remainingReceiptAmount: reciptdata[0].remainingReceiptAmount ?? 0,
        };
        setReciptData(model);
        console.log("Mapped Receipt Data:", model);
      }
    } catch (error) {
      console.error("Error fetching scheme data:", error);
    }
  };

  const handleNumberOnly = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const input = e.target as HTMLInputElement;
    if (
      !/[0-9]/.test(e.key) &&
      e.key !== "." &&
      !["Backspace", "Tab", "ArrowLeft", "ArrowRight", "Delete"].includes(e.key)
    ) {
      e.preventDefault();
    }
    if (e.key === "." && input.value.includes(".")) {
      e.preventDefault();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    const allowedTypes = ["application/pdf", "image/png", "image/jpeg"];
    if (!allowedTypes.includes(selectedFile.type)) {
      seterrorfileupload("Only PDF, JPG, or PNG files are allowed.");
      setFile(null);
      setFileUrl("");
      e.target.value = ""; // reset input
      return;
    }

    setFormData((prev) => ({
      ...prev,
      grcopyDocName: selectedFile.name,
      grcopyDocPath: URL.createObjectURL(selectedFile),
    }));

    seterrorfileupload("");
    setFile(selectedFile);
    setFileUrl(URL.createObjectURL(selectedFile));

    // ✅ Clear validation error if any
    setErrors((prev) => ({ ...prev, grcopyDocName: "" }));
  };

  const handleRemoveFile = () => {
    setFile(null);
    setFileUrl("");
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.assigneBudgetAmount || formData.assigneBudgetAmount <= 0) {
      newErrors.assigneBudgetAmount =
        "Receipt amount is required and must be greater than 0";
    }

    if (!formData.sanctionedOrderNo?.trim()) {
      newErrors.sanctionedOrderNo = "Sanction order number is required";
    }
    if (!selectedYear) {
      newErrors.financialYear = "Financial year is required";
    }
    if (!selectedScheme) {
      newErrors.cashBookId = "scheme Name is required";
    }

    if (!selectedComponent) {
      newErrors.headCodeId = "component name is required";
    }
    if (!file) {
      newErrors.grcopyDocName = "Sanction order copy is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // ✅ valid if no errors
  };

  const handleReceiptAmountChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const value = e.target.value;

    setFormData((prev) => ({
      ...prev,
      assigneBudgetAmount: Number(value),
    }));
    if (errors.assigneBudgetAmount && value.trim() !== "") {
      setErrors((prev) => ({ ...prev, assigneBudgetAmount: "" }));
    }
  };
  const handleSanctionOrderNoChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const value = e.target.value;

    setFormData((prev) => ({
      ...prev,
      sanctionedOrderNo: value,
    }));
    if (errors.sanctionedOrderNo && value.trim() !== "") {
      setErrors((prev) => ({ ...prev, sanctionedOrderNo: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    debugger;
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    await showSaveConfirmation();
  };

  const handleclear = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormData({
      cashBookId: 0,
      headCodeId: 0,
      headcodeName: "",
      financialYear: "",
      schemeBudgetAmount: 0,
      assigneBudgetAmount: 0,
      createBy: 0,
      grcopyDocName: "",
      grcopyDocPath: "",
      sanctionedOrderNo: "",
    });
    setSelectedYear("");
    setSelectedScheme("");
    setSelectedComponent("");
    setReciptData(null);
    setFile(null);
    setFileUrl("");
    seterrorfileupload("");
    setErrors({});
  };

  const showSaveConfirmation = async () => {
    await showPopup({
      type: "alert",
      title: "Are you sure?",
      message: "Do you want to save this receipt?",
      showCancel: true,
      confirmText: "Yes, Save it",
      onConfirm: handleSaveReceipt, // run only if confirmed
    });
  };

  const handleSaveReceipt = async () => {
    const dataToSend = {
      ...formData,
      createBy: user ? user.userId : 0,
    };

    console.log("Final Form Data to send:", dataToSend);

    try {
      const response = await reciptentryapi(dataToSend);
      console.log("API Response:", response);

      await showPopup({
        type: "success",
        title: "Saved!",
        message: `Receipt saved successfully. 
        \nDemand No: ${response.demandNo}`,
      });

      setFormData({
        cashBookId: 0,
        headCodeId: 0,
        headcodeName: "",
        financialYear: "",
        schemeBudgetAmount: 0,
        assigneBudgetAmount: 0,
        createBy: 0,
        grcopyDocName: "",
        grcopyDocPath: "",
        sanctionedOrderNo: "",
      });
      setSelectedYear("");
      setSelectedScheme("");
      setSelectedComponent("");
      setReciptData(null);
      setFile(null);
      setFileUrl("");
      seterrorfileupload("");
    } catch (error) {
      console.error("Error while saving receipt:", error);
      await showPopup({
        type: "error",
        title: "Error!",
        message: "Failed to save receipt!",
      });
    }
  };

  return (
    <>
      <form className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <div className="mb-2 block">
            <Label htmlFor="financialYear">Financial Year</Label>
          </div>
          <Select
            name="financialYear"
            value={selectedYear}
            onChange={handleYearChange}
            color={errors.financialYear ? "failure" : "gray"}
          >
            <option value="">Select Financial Year</option>
            {financialYear.map((fy) => (
              <option key={fy.value} value={fy.value}>
                {fy.label}
              </option>
            ))}
          </Select>

          {errors.financialYear && (
            <p className="mt-1 text-sm text-red-500">{errors.financialYear}</p>
          )}
        </div>
        <div>
          <div className="mb-2 block">
            <Label htmlFor="schemeName">Scheme Name</Label>
          </div>
          <Select
            name="schemeName"
            value={selectedScheme}
            onChange={handleSchemeSelect}
            color={errors.cashBookId ? "failure" : "gray"}
          >
            <option value="">Select Scheme</option>
            {schemeName.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </Select>
          {errors.cashBookId && (
            <p className="mt-1 text-sm text-red-500">{errors.cashBookId}</p>
          )}
        </div>
        <div>
          <div className="mb-2 block">
            <Label htmlFor="componentName">Component Name</Label>
          </div>
          <Select
            name="componentName"
            value={selectedComponent}
            color={errors.headCodeId ? "failure" : "gray"}
            onChange={handleComponentSelect}
          >
            <option value="">Select Component</option>
            {componentName.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </Select>
          {errors.headCodeId && (
            <p className="mt-1 text-sm text-red-500">{errors.headCodeId}</p>
          )}
        </div>
        <div>
          <div className="mb-2 block">
            <Label htmlFor="receiptAmount">Total Receipt Amount</Label>
          </div>
          <TextInput
            name="receiptAmount"
            type="number"
            value={ReciptData?.receiptAmount ?? ""}
            readOnly
          />
        </div>

        <div>
          <div className="mb-2 block">
            <Label htmlFor="totalSpentAmount">Total Spent Amount</Label>
          </div>
          <TextInput
            name="totalSpentAmount"
            type="number"
            value={ReciptData?.totalSpentAmount ?? ""}
            readOnly
          />
        </div>

        <div>
          <div className="mb-2 block">
            <Label htmlFor="remainingReceiptAmount">
              Remaining Receipt Amount
            </Label>
          </div>
          <TextInput
            name="remainingReceiptAmount"
            type="number"
            value={ReciptData?.remainingReceiptAmount ?? ""}
            readOnly
          />
        </div>

        <div>
          <div className="mb-2 block">
            <Label htmlFor="sanctionOrderNumber">Sanction Order Number</Label>
          </div>
          <TextInput
            name="sanctionOrderNumber"
            type="text"
            value={formData.sanctionedOrderNo}
            onChange={handleSanctionOrderNoChange}
            required
            color={errors.sanctionedOrderNo ? "failure" : "gray"}
          />
          {errors.sanctionedOrderNo && (
            <p className="mt-1 text-sm text-red-500">
              {errors.sanctionedOrderNo}
            </p>
          )}
        </div>

        <div>
          <div className="mb-2 block">
            <Label htmlFor="receiptAmount"> Receipt Amount</Label>
          </div>
          <TextInput
            name="receiptAmount"
            type="text"
            required
            value={formData.assigneBudgetAmount}
            onKeyDown={handleNumberOnly}
            onChange={handleReceiptAmountChange}
            color={errors.assigneBudgetAmount ? "failure" : "gray"}
          />
          {errors.assigneBudgetAmount && (
            <p className="mt-1 text-sm text-red-500">
              {errors.assigneBudgetAmount}
            </p>
          )}
        </div>

        <div>
          <div className="mb-2 block">
            <Label htmlFor="sanctionOrderCopy"> Sanction Order Copy</Label>
          </div>
          <FileInput
            name="sanctionOrderCopy"
            required
            onChange={handleFileChange}
            color={errors.grcopyDocName ? "failure" : "gray"}
            accept=".pdf,.jpg,.jpeg,.png"
          />
          {errors.grcopyDocName && (
            <p className="text-sm text-red-500">{errors.grcopyDocName}</p>
          )}
          {errorfileupload && (
            <p className="text-sm text-red-500">{errorfileupload}</p>
          )}

          {errors && <p className="text-sm text-red-500">{errorfileupload}</p>}

          {file && (
            <div className="flex items-center gap-2">
              <p className="text-sm text-green-600">
                Selected: <strong>{file.name}</strong> →{" "}
                <a
                  href={fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-600 underline"
                >
                  Open
                </a>
              </p>

              {/* ❌ Remove button */}
              <span
                onClick={handleRemoveFile}
                className="cursor-pointer text-lg font-bold text-red-500 hover:text-red-700"
              >
                ❌
              </span>
            </div>
          )}
        </div>
        <div>
          {/* {user && (
            <>
              <p>Employee: {user[0].employeeName}</p>
              <p>Designation: {user[0].designation}</p>
              <p>IA: {user[0].iaName}</p>
              <p>Financial Year: {user.financialYear}</p>
            
              <p>ULB ID: {user[0].ulbid}</p>
              <p>UType ID: {user[0].uTypeID}</p>
          
              <p>
                Password Change Remaining Days: {user[0].passChangeRemainingDay}
              </p>
            </>
          )} */}
        </div>
      </form>
      <div className="mt-4 flex justify-center-safe gap-2">
        <Button onClick={handleSubmit}>Submit</Button>
        <Button onClick={handleclear}>Clear</Button>
      </div>
    </>
  );
}
