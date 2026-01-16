import {
  Button,
  Card,
  Checkbox,
  Datepicker,
  Label,
  Radio,
  TextInput,
} from "flowbite-react";
import React from "react";

export default function Inward() {
  return (
    <div>
      <Card className="max-w-full">
        <div className="rounded-t-lg">
          <div className="rounded-t-lg bg-sky-500 p-2 font-semibold text-white">
            Form Inward
          </div>
          <div className="border border-sky-500 p-4">
            <div className="fw-bolder mt-2 mb-6 bg-sky-100 p-2 px-4">
              personal Details -:
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="flex items-center gap-4">
                <div className="w-1/3">
                  <Label htmlFor="username"> Form No.</Label>
                </div>
                <div className="w-2/3">
                  <TextInput
                    id="username"
                    type="text"
                    placeholder="Enter Form No"
                    required
                  />
                </div>
              </div>
              <div className="">
                <div className="flex items-center gap-4">
                  <Button>Validate</Button>
                  <Button color="purple">Reset</Button>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="flex items-center gap-4">
                <div className="w-1/3">
                  <Label htmlFor="username"> PAN No</Label>
                </div>
                <div className="w-2/3">
                  <TextInput
                    id="username"
                    type="text"
                    placeholder="Enter PAN No"
                    required
                  ></TextInput>
                </div>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="flex items-center gap-4">
                <div className="w-1/3">
                  <Label htmlFor="username">Date of Birth</Label>
                </div>
                <div className="w-2/3">
                  <Datepicker
                    id="username"
                    type="Date"
                    placeholder=""
                    required
                  ></Datepicker>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Button>Validate</Button>
                <Button color="purple">Reset</Button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="flex items-center gap-4">
                <div className="w-1/3">
                  <Label htmlFor="username">FirstName</Label>
                </div>
                <div className="w-2/3">
                  <TextInput
                    id="username"
                    type="text"
                    placeholder=""
                    required
                  ></TextInput>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-1/3">
                  <Label htmlFor="username">Middle Name</Label>
                </div>
                <div className="w-2/3">
                  <TextInput
                    id="username"
                    type="text"
                    placeholder=""
                    required
                  ></TextInput>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-1/3">
                  <Label htmlFor="username">Last Name</Label>
                </div>
                <div className="w-2/3">
                  <TextInput
                    id="username"
                    type="text"
                    placeholder=""
                    required
                  ></TextInput>
                </div>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="flex items-center gap-4">
                <div className="w-1/3">
                  <Label>Gender</Label>
                </div>
                <div className="flex w-2/3 gap-4">
                  <div className="flex items-center gap-2">
                    <Radio id="male" name="gender" value="Male" />
                    <Label htmlFor="male">Male</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Radio id="female" name="gender" value="Female" />
                    <Label htmlFor="female">Female</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Radio id="other" name="gender" value="Other" />
                    <Label htmlFor="other">Other</Label>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="flex items-center gap-4">
                <div className="w-1/3">
                  <Label>Maritial Status</Label>
                </div>
                <div className="flex w-2/3 gap-4">
                  <div className="flex items-center gap-2">
                    <Radio id="male" name="gender" value="Male" />
                    <Label htmlFor="male">Married</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Radio id="female" name="gender" value="Female" />
                    <Label htmlFor="female">Un-Married</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Radio id="other" name="gender" value="Other" />
                    <Label htmlFor="other">Widow</Label>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="flex items-center gap-4">
                <div className="w-1/3">
                  <Label>Father/Husband</Label>
                </div>
                <div className="flex w-2/3 gap-4">
                  <div className="flex items-center gap-2">
                    <Radio id="male" name="gender" value="Male" />
                    <Label htmlFor="male">Father</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Radio id="female" name="gender" value="Female" />
                    <Label htmlFor="female">Husband</Label>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="flex items-center gap-4">
                <div className="w-1/3">
                  <Label>Father/Husband</Label>
                </div>
                <div className="w-2/3 gap-4">
                  <TextInput type="text"></TextInput>
                </div>
              </div>
            </div>

            <div className="fw-bolder mt-6 mb-6 bg-sky-100 p-2 px-4">
              Product Details -:
            </div>
            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="flex items-center gap-4">
                {/* Label on left */}
                <div className="w-1/3">
                  <Label>Scheme</Label>
                </div>

                {/* Radios on right */}
                <div className="flex w-2/3 flex-wrap gap-4">
                  <div className="flex items-center gap-2">
                    <Radio id="nre-pis" name="scheme" value="NRE-PIS" />
                    <Label htmlFor="nre-pis">NRE-PIS</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Radio id="nrenon-pis" name="scheme" value="NRENON-PIS" />
                    <Label htmlFor="nrenon-pis">NRENON - PIS</Label>
                  </div>

                  <div className="flex items-center gap-2">
                    <Radio id="nro-pis" name="scheme" value="NRO-PIS" />
                    <Label htmlFor="nro-pis">NRO - PIS</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Radio id="nronon-pis" name="scheme" value="NRONON-PIS" />
                    <Label htmlFor="nronon-pis">NRONON - PIS</Label>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="flex items-center gap-4">
                {/* Label on left */}
                <div className="w-1/3">
                  <Label>Product</Label>
                </div>

                {/* Radios on right */}
                <div className="flex w-2/3 flex-wrap gap-4">
                  <div className="flex items-center gap-2">
                    <Radio id="nre-pis" name="scheme" value="NRE-PIS" />
                    <Label htmlFor="nre-pis">Eqity</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Radio id="nrenon-pis" name="scheme" value="NRENON-PIS" />
                    <Label htmlFor="nrenon-pis">MF</Label>
                  </div>

                  <div className="flex items-center gap-2">
                    <Radio id="nro-pis" name="scheme" value="NRO-PIS" />
                    <Label htmlFor="nro-pis">IPO</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Radio id="nronon-pis" name="scheme" value="NRONON-PIS" />
                    <Label htmlFor="nronon-pis"> FNO</Label>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="flex items-center gap-4">
                {/* Label on left */}
                <div className="w-1/3">
                  <Label>POA</Label>
                </div>

                {/* Radios on right */}
                <div className="flex w-2/3 flex-wrap gap-4">
                  <div className="flex items-center gap-2">
                    <Checkbox id="nre-pis" name="scheme" value="NRE-PIS" />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="flex items-center gap-4">
                {/* Label on left */}
                <div className="w-1/3">
                  <Label>Is exist DP</Label>
                </div>

                {/* Radios on right */}
                <div className="flex w-2/3 flex-wrap gap-4">
                  <div className="flex items-center gap-2">
                    <Radio id="nre-pis" name="scheme" value="NRE-PIS" />
                    <Label htmlFor="nre-pis">YES</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Radio id="nrenon-pis" name="scheme" value="NRENON-PIS" />
                    <Label htmlFor="nrenon-pis">NO</Label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
