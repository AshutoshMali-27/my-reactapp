import { Button, FileInput, Label, Select, TextInput } from "flowbite-react";
import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../../app/hook";
import {
  fetchFinancialYears,
  fetchSchemes,
  fetchComponents,
  fetchSchemeDataThunk,
  saveReceiptData,
  setSelectedYear,
  setSelectedScheme,
  setSelectedComponent,
  resetSelections,
} from "../ReciptSlice";
import { type TblSchemeBudgetDummy } from "../reciptentrymodel";
import { showPopup } from "../../../shared/PopupService";

export default function ReciptForm() {
  const dispatch = useAppDispatch();
  const {
    financialYears,
    schemes,
    components,
    schemeData,
    saveStatus,
    saveError,
    selectedYear,
    selectedScheme,
    selectedComponent,
  } = useAppSelector((state) => state.receipt);
  const user = useAppSelector((state) => state.auth.user);
  const [file, setFile] = useState<File | null>(null);
  const [fileUrl, setFileUrl] = useState<string>("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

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

  // 🔹 Fetch dropdown data on mount
  useEffect(() => {
    dispatch(fetchFinancialYears());
    dispatch(fetchSchemes());
  }, [dispatch]);

  // 🔹 Year change
  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const yearId = Number(e.target.value);
    const yearLabel = e.target.options[e.target.selectedIndex].text;

    dispatch(setSelectedYear(yearId || "")); // update Redux state
    setFormData((prev) => ({ ...prev, financialYear: yearLabel }));

    if (errors.financialYear && yearId) {
      setErrors((prev) => ({ ...prev, financialYear: "" }));
    }
  };

  // 🔹 Scheme change
  const handleSchemeSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const schemeId = Number(e.target.value);

    dispatch(setSelectedScheme(schemeId || ""));
    setFormData((prev) => ({ ...prev, cashBookId: schemeId }));

    if (errors.cashBookId && schemeId) {
      setErrors((prev) => ({ ...prev, cashBookId: "" }));
    }
    if (schemeId) {
      dispatch(fetchComponents(schemeId));
    }
  };

  // 🔹 Component change
  const handleComponentSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const compId = Number(e.target.value);
    const compLabel = e.target.options[e.target.selectedIndex].text;

    dispatch(setSelectedComponent(compId || ""));
    setFormData((prev) => ({
      ...prev,
      headCodeId: compId,
      headcodeName: compLabel,
    }));

    if (errors.headCodeId && compId) {
      setErrors((prev) => ({ ...prev, headCodeId: "" }));
    }
    if (selectedScheme && selectedYear) {
      dispatch(
        fetchSchemeDataThunk({
          schemeId: Number(selectedScheme),
          year: formData.financialYear,
          componentId: compId,
        }),
      );
    }
  };

  // 🔹 Receipt Amount Change
  const handleReceiptAmountChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, assigneBudgetAmount: Number(value) }));
    if (errors.assigneBudgetAmount && value.trim() !== "") {
      setErrors((prev) => ({ ...prev, assigneBudgetAmount: "" }));
    }
  };

  // 🔹 Sanction Order No
  const handleSanctionOrderNoChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, sanctionedOrderNo: value }));
    if (errors.sanctionedOrderNo && value.trim() !== "") {
      setErrors((prev) => ({ ...prev, sanctionedOrderNo: "" }));
    }
  };

  // 🔹 File Upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    const allowedTypes = ["application/pdf", "image/png", "image/jpeg"];
    if (!allowedTypes.includes(selectedFile.type)) {
      setErrors((prev) => ({
        ...prev,
        grcopyDocName: "Only PDF, JPG, or PNG allowed.",
      }));
      setFile(null);
      setFileUrl("");
      return;
    }

    setFormData((prev) => ({
      ...prev,
      grcopyDocName: selectedFile.name,
      grcopyDocPath: URL.createObjectURL(selectedFile),
    }));

    setFile(selectedFile);
    setFileUrl(URL.createObjectURL(selectedFile));
    setErrors((prev) => ({ ...prev, grcopyDocName: "" }));
  };

  const handleRemoveFile = () => {
    setFile(null);
    setFileUrl("");
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.assigneBudgetAmount || formData.assigneBudgetAmount <= 0) {
      newErrors.assigneBudgetAmount = "Receipt amount is required.";
    }
    if (!formData.sanctionedOrderNo?.trim()) {
      newErrors.sanctionedOrderNo = "Sanction order number is required.";
    }
    if (!selectedYear) {
      newErrors.financialYear = "Financial year is required.";
    }
    if (!selectedScheme) {
      newErrors.cashBookId = "Scheme is required.";
    }
    if (!selectedComponent) {
      newErrors.headCodeId = "Component is required.";
    }
    if (!file) {
      newErrors.grcopyDocName = "Sanction order copy is required.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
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

  // 🔹 Submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    await showPopup({
      type: "alert",
      title: "Are you sure?",
      message: "Do you want to save this receipt?",
      showCancel: true,
      confirmText: "Yes, Save it",
      onConfirm: async () => {
        try {
          const resultAction = await dispatch(
            saveReceiptData({ ...formData, createBy: user?.userId ?? 0 }),
          );

          if (saveReceiptData.fulfilled.match(resultAction)) {
            const response = resultAction.payload;
            await showPopup({
              type: "success",
              title: "Saved!",
              message: `Receipt saved successfully.\nDemand No: ${response.demandNo}`,
              confirmText: "OK",
              onConfirm: () => {
                // ✅ Reset Redux + form
                dispatch(resetSelections());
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
                setFile(null);
                setFileUrl("");
                setErrors({});
              },
            });
          } else {
            await showPopup({
              type: "error",
              title: "Error!",
              message: "Failed to save receipt!",
            });
          }
        } catch (error) {
          console.error("Error while saving receipt:", error);
          await showPopup({
            type: "error",
            title: "Error!",
            message: "Unexpected error occurred!",
          });
        }
      },
    });
  };

  // 🔹 Clear
  const handleClear = () => {
    dispatch(resetSelections());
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
    setFile(null);
    setFileUrl("");
    setErrors({});
  };

  return (
    <>
      <form className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* Financial Year */}
        <div>
          <Label htmlFor="financialYear">Financial Year</Label>
          <Select
            value={selectedYear}
            onChange={handleYearChange}
            color={errors.financialYear ? "failure" : "gray"}
          >
            <option value="">Select Financial Year</option>
            {financialYears.map((fy) => (
              <option key={fy.value} value={fy.value}>
                {fy.label}
              </option>
            ))}
          </Select>
          {errors.financialYear && (
            <p className="text-sm text-red-500">{errors.financialYear}</p>
          )}
        </div>

        {/* Scheme */}
        <div>
          <Label htmlFor="scheme">Scheme</Label>
          <Select
            value={selectedScheme}
            onChange={handleSchemeSelect}
            color={errors.cashBookId ? "failure" : "gray"}
          >
            <option value="">Select Scheme</option>
            {schemes.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </Select>
          {errors.cashBookId && (
            <p className="text-sm text-red-500">{errors.cashBookId}</p>
          )}
        </div>

        {/* Component */}
        <div>
          <Label htmlFor="component">Component</Label>
          <Select
            value={selectedComponent}
            onChange={handleComponentSelect}
            color={errors.headCodeId ? "failure" : "gray"}
          >
            <option value="">Select Component</option>
            {components.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </Select>
          {errors.headCodeId && (
            <p className="text-sm text-red-500">{errors.headCodeId}</p>
          )}
        </div>

        {/* Receipt Data (readonly) */}
        <div>
          <Label htmlFor="receiptAmount">Total Receipt Amount</Label>
          <TextInput
            name="receiptAmount"
            type="number"
            value={schemeData?.[0]?.receiptAmount ?? ""}
            readOnly
          />
        </div>
        <div>
          <Label htmlFor="totalSpentAmount">Total Spent Amount</Label>
          <TextInput
            name="totalSpentAmount"
            type="number"
            value={schemeData?.[0]?.totalSpentAmount ?? ""}
            readOnly
          />
        </div>
        <div>
          <Label htmlFor="remainingReceiptAmount">
            Remaining Receipt Amount
          </Label>
          <TextInput
            name="remainingReceiptAmount"
            type="number"
            value={schemeData?.[0]?.remainingReceiptAmount ?? ""}
            readOnly
          />
        </div>

        {/* Sanction Order No */}
        <div>
          <Label>Sanction Order No</Label>
          <TextInput
            value={formData.sanctionedOrderNo}
            onChange={handleSanctionOrderNoChange}
            color={errors.sanctionedOrderNo ? "failure" : "gray"}
          />
          {errors.sanctionedOrderNo && (
            <p className="text-sm text-red-500">{errors.sanctionedOrderNo}</p>
          )}
        </div>

        {/* Receipt Amount */}
        <div>
          <Label>Receipt Amount</Label>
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

        {/* File Upload */}
        <div>
          <Label>Sanction Order Copy</Label>
          <FileInput
            onChange={handleFileChange}
            accept=".pdf,.jpg,.jpeg,.png"
          />
          {errors.grcopyDocName && (
            <p className="text-sm text-red-500">{errors.grcopyDocName}</p>
          )}
          {file && (
            <div className="flex items-center gap-2">
              <p className="text-sm text-green-600">
                Selected: {file.name} →{" "}
                <a
                  href={fileUrl}
                  target="_blank"
                  className="text-blue-600 underline"
                >
                  Open
                </a>
              </p>
              <X
                onClick={handleRemoveFile}
                className="cursor-pointer text-red-600"
              />
            </div>
          )}
        </div>
      </form>

      {/* Buttons */}
      <div className="mt-4 flex gap-2">
        <Button onClick={handleSubmit}>Submit</Button>
        <Button color="gray" onClick={handleClear}>
          Clear
        </Button>
      </div>
    </>
  );
}
