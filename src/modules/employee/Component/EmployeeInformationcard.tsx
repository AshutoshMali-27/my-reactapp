import { Avatar, Badge, Card } from "flowbite-react";
import React from "react";

export default function EmployeeInformationcard() {
  return (
    <>
      <Card className="max-w-full">
        <div className="flex items-center justify-end">
          <div className="flex flex-wrap gap-2">
            <Badge color="yellow">Edit</Badge>
            <Badge color="indigo">Upload Photo</Badge>
            <Badge color="purple">Remove Photo</Badge>
            <Badge color="failure">Deactivate</Badge>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="col-span-1 content-center">
            <div className="flex flex-col items-center">
              <div className="flex flex-col items-center">
                <div className="flex h-40 w-40 items-center justify-center rounded-full bg-blue-500 text-7xl text-white">
                  AM
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-2">
            <div className="flex flex-col gap-3">
              <h2 className="text-md-3 mr-3 font-bold dark:text-gray-100">
                ZeroHRM Employee
              </h2>
              <h4 className="text-md dark:text-gray-100">440-223-234</h4>
              <h4 className="text-md dark:text-gray-100">admin@zerohrm.com</h4>
              <div>
                <span className="text-md font-bold dark:text-gray-100">
                  Employee Name :
                </span>
                <span className="text-md dark:text-gray-100"> EMP001</span>
              </div>
              <div>
                <span className="text-md font-bold dark:text-gray-100">
                  Timezone :
                </span>
                <span className="text-md dark:text-gray-100">
                  {" "}
                  Europe/London
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </>
  );
}
